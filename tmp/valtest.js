var LR={Flat:['flat-maisonette'],Terraced:['terraced'],Semi:['semi-detached'],Detached:['detached'],HMO:['terraced','semi-detached']};
var NAME={Flat:'flat',Terraced:'terraced house',Semi:'semi-detached house',Detached:'detached house',HMO:'house'};
var COND={'Good':1,'Needs some work':0.93,'Needs full refurb':0.82,'Not sure':0.93};
var SPQ='https://landregistry.data.gov.uk/landregistry/query?output=json&query=';
var PFX='PREFIX lrppi: <http://landregistry.data.gov.uk/def/ppi/> PREFIX lrcommon: <http://landregistry.data.gov.uk/def/common/> PREFIX ukhpi: <http://landregistry.data.gov.uk/def/ukhpi/> ';
function q(a,p){var i=(a.length-1)*p,lo=Math.floor(i),hi=Math.ceil(i);return a[lo]+(a[hi]-a[lo])*(i-lo)}
function r5(x){return Math.round(x/5000)*5000}
function gbp(x){return '£'+Math.round(x).toLocaleString('en-GB')}
function getJSON(u){return fetch(u).then(function(r){if(!r.ok)throw r.status;return r.json()})}
function sparql(s){return getJSON(SPQ+encodeURIComponent(PFX+s)).then(function(r){return r.results.bindings})}
function slug(s){return (s||'').toLowerCase().replace(/,/g,'').replace(/&/g,'and').replace(/\s+/g,'-')}
function monthsAgo(m){var d=new Date();d.setMonth(d.getMonth()-m);return d.toISOString().slice(0,10)}
function comps(lat,lon,radius,months,types){
  return getJSON('https://api.postcodes.io/postcodes?lon='+lon+'&lat='+lat+'&radius='+radius+'&limit=100').then(function(j){
    var pcs=(j.result||[]).map(function(x){return '"'+x.postcode+'"'});if(!pcs.length)return [];
    return sparql('SELECT ?amount ?type WHERE { VALUES ?pc { '+pcs.join(' ')+' } ?addr lrcommon:postcode ?pc . ?tx lrppi:propertyAddress ?addr ; lrppi:pricePaid ?amount ; lrppi:transactionDate ?date ; lrppi:propertyType ?type ; lrppi:newBuild ?nb ; lrppi:transactionCategory <http://landregistry.data.gov.uk/def/ppi/standardPricePaidTransaction> . FILTER(?nb = false && ?date > "'+monthsAgo(months)+'"^^<http://www.w3.org/2001/XMLSchema#date>) }')
      .then(function(b){return b.filter(function(x){return types.indexOf(x.type.value.split('/').pop())>-1}).map(function(x){return +x.amount.value})});
  });
}
function lastSale(pc,no){
  if(!no)return Promise.resolve(null);
  if(exact)return sparql('SELECT ?amount ?date WHERE { ?addr lrcommon:postcode "'+pc+'" ; lrcommon:paon "'+exact.paon.replace(/"/g,'')+'" . '+(exact.saon?'?addr lrcommon:saon "'+exact.saon.replace(/"/g,'')+'" . ':'FILTER NOT EXISTS { ?addr lrcommon:saon ?s } ')+'?tx lrppi:propertyAddress ?addr ; lrppi:pricePaid ?amount ; lrppi:transactionDate ?date . OPTIONAL { ?tx lrppi:newBuild ?nb } } ORDER BY DESC(?date) LIMIT 1').then(function(b){return b[0]?{price:+b[0].amount.value,date:b[0].date.value,nb:!!(b[0].nb&&b[0].nb.value==='true')}:null}).catch(function(){return null});
  var want=no.toUpperCase().replace(/[^A-Z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
  return sparql('SELECT ?paon ?saon ?amount ?date ?nb WHERE { ?addr lrcommon:postcode "'+pc+'" ; lrcommon:paon ?paon . OPTIONAL { ?addr lrcommon:saon ?saon } ?tx lrppi:propertyAddress ?addr ; lrppi:pricePaid ?amount ; lrppi:transactionDate ?date . OPTIONAL { ?tx lrppi:newBuild ?nb } } ORDER BY DESC(?date)').then(function(b){
    var clean=function(s){return (s||'').toUpperCase().replace(/[^A-Z0-9 ]/g,' ').replace(/\s+/g,' ').trim()};
    var hit=b.filter(function(x){var p=clean(x.paon&&x.paon.value),s=clean(x.saon&&x.saon.value);
      if(!s)return p===want||want===p.split(' ')[0]||want.indexOf(p+' ')===0;
      return want.indexOf(p)>-1&&want.indexOf(s.replace(/^FLAT /,''))>-1;})[0];
    return hit?{price:+hit.amount.value,date:hit.date.value,nb:!!(hit.nb&&hit.nb.value==='true')}:null;
  }).catch(function(){return null});
}
var HPIP={Flat:'housePriceIndexFlatMaisonette',Terraced:'housePriceIndexTerraced',Semi:'housePriceIndexSemiDetached',Detached:'housePriceIndexDetached',HMO:'housePriceIndexTerraced'};
function hpiRatio(regions,date,ptype){
  var ym=date.slice(0,7),prop=HPIP[ptype]||'housePriceIndex';
  function tryR(i,pr){
    if(i>=regions.length){return pr!=='housePriceIndex'?tryR(0,'housePriceIndex'):Promise.resolve(null)}
    return sparql('SELECT ?m ?hpi WHERE { ?o ukhpi:refRegion <http://landregistry.data.gov.uk/id/region/'+regions[i]+'> ; ukhpi:refMonth ?m ; ukhpi:'+pr+' ?hpi . FILTER(?m = "'+ym+'"^^<http://www.w3.org/2001/XMLSchema#gYearMonth> || ?m >= "'+monthsAgo(6).slice(0,7)+'"^^<http://www.w3.org/2001/XMLSchema#gYearMonth>) } ORDER BY ?m').then(function(b){
      if(b.length<2||b[0].m.value!==ym)return tryR(i+1,pr);
      return {ratio:+b[b.length-1].hpi.value/+b[0].hpi.value,region:regions[i]};
    }).catch(function(){return tryR(i+1,pr)});
  }
  return tryR(0,prop);
}
// Sales of the same kind of property in the same postcode (the strongest evidence), brought up to today's prices
function pcComps(pc,types,regions,ptype){
  return sparql('SELECT ?amount ?date ?type WHERE { ?addr lrcommon:postcode "'+pc+'" . ?tx lrppi:propertyAddress ?addr ; lrppi:pricePaid ?amount ; lrppi:transactionDate ?date ; lrppi:propertyType ?type ; lrppi:newBuild ?nb ; lrppi:transactionCategory <http://landregistry.data.gov.uk/def/ppi/standardPricePaidTransaction> . FILTER(?nb = false && ?date > "'+monthsAgo(120)+'"^^<http://www.w3.org/2001/XMLSchema#date>) } ORDER BY DESC(?date)').then(function(b){
    var a=b.filter(function(x){return types.indexOf(x.type.value.split('/').pop())>-1}).map(function(x){return {p:+x.amount.value,d:x.date.value}}).slice(0,12);
    if(a.length<2)return null;
    var ms={};a.forEach(function(x){ms[x.d.slice(0,7)]=1});
    return Promise.all(Object.keys(ms).map(function(m){return hpiRatio(regions,m+'-01',ptype).then(function(h){ms[m]=h?h.ratio:1})})).then(function(){
      var v=a.map(function(x){return x.p*ms[x.d.slice(0,7)]}).sort(function(x,y){return x-y});
      var latest=a.map(function(x){return x.d}).sort().pop();
      return {n:a.length,med:q(v,.5),max:v[v.length-1],arr:v,latest:latest};
    });
  }).catch(function(){return null});
}
// Where in the local spread of sales this size of property usually sits
var BEDQ={Flat:{Studio:[.08,.2,.35],'1':[.2,.35,.5],'2':[.4,.55,.7],'3':[.55,.7,.85]},
  _:{Studio:[.1,.2,.35],'1':[.15,.25,.4],'2':[.2,.35,.5],'3':[.35,.5,.65],'4':[.55,.7,.85],'5+':[.7,.8,.9]}};
function bandFor(t,b){var m=BEDQ[t]||BEDQ._;return m[b]||(t==='Flat'?m['3']:BEDQ._[b])||[.3,.5,.7]}
function manual(why){return {manual:true,why:why}}
function runValuation(){
  var t=val.ptype;
  if(!place)return Promise.resolve(manual('postcode'));
  if(t==='Portfolio')return Promise.resolve(manual('portfolio'));
  if(t==='Commercial')return Promise.resolve(manual('commercial'));
  if(place.country!=='England'&&place.country!=='Wales')return Promise.resolve(manual('region'));
  var tries=[[800,24],[1600,36]],band=bandFor(t,val.beds);
  function attempt(i){
    if(i>=tries.length)return Promise.resolve(null);
    return comps(place.latitude,place.longitude,tries[i][0],tries[i][1],LR[t]).then(function(a){
      if(a.length<5)return attempt(i+1);
      a.sort(function(x,y){return x-y});
      return {lo:q(a,band[0]),hi:q(a,band[2]),med:q(a,band[1]),mid:q(a,.5),n:a.length,km:tries[i][0]/1000,yrs:tries[i][1]/12,arr:a};
    });
  }
  var regions=[slug(place.admin_district),slug(place.region),slug(place.country)];
  var own=lastSale(place.postcode,houseNo).then(function(s){
    if(!s)return null;
    return hpiRatio(regions,s.date,t).then(function(h){return h?{price:s.price,date:s.date,nb:s.nb,now:s.price*h.ratio,ratio:h.ratio}:null});
  });
  var pcs=pcComps(place.postcode,LR[t],regions,t);
  return Promise.all([attempt(0).catch(function(){return null}),own,pcs]).then(function(r){
    var c=r[0],o=r[1],p=r[2],k=COND[val.cond]||1,est,lo,hi,basis=[],parts=[];
    // A property's own last sale is only trusted if it's fairly recent. New-build sales carry a developer premium,
    // and sales from long ago (especially around the 2007 peak) drift badly when indexed forward.
    var ow=0;
    if(o){var yrs=(Date.now()-new Date(o.date))/31557600000;
      if(o.nb)o.now*=0.88;
      ow=yrs<=4?0.6:yrs<=8?0.35:yrs<=12?0.15:0;
      if(o.nb&&yrs>4)ow=Math.min(ow,0.1);
      o.used=ow>0;o.yrs=yrs}
    if(o&&ow)parts.push([o.now,ow]);
    if(p)parts.push([p.med,0.7]);
    if(c)parts.push([c.med,p?0.3:0.6]);
    if(!parts.length)return manual('data');
    if(parts.length===1&&c&&!o&&!p){lo=c.lo*k;hi=c.hi*k;if(hi-lo<10000){lo*=0.97;hi*=1.03}}
    else{var tw=0,sum=0;parts.forEach(function(x){sum+=x[0]*x[1];tw+=x[1]});est=sum/tw;
      if(p&&est>p.max*1.05)est=p.max*1.05; // never above the best recent sale in the same postcode
      if(c&&c.arr&&c.arr.length>=5){var top=q(c.arr,0.9);if(est>top&&!(p&&p.med>top))est=top} // and not above the top of local sales unless the street supports it
      lo=est*0.95*k;hi=est*1.05*k}
    if(o&&o.used)basis.push('its last sale ('+gbp(o.price)+', '+o.date.slice(0,4)+') adjusted for local '+(t==='Flat'?'flat ':'')+'price growth');
    if(p)basis.push(p.n+' sales of similar property in the same postcode');
    if(c)basis.push(c.n+' '+NAME[t]+' sales within '+(c.km<1?'0.8':c.km)+' km in the last '+c.yrs+' years');
    return {lo:r5(lo),hi:r5(hi),basis:'Based on '+basis.join(', ')+' (HM Land Registry)'+(k<1?', allowing for the work it needs.':'.'),own:!!o,o:o,c:c,p:p,k:k};
  }).catch(function(){return manual('data')});
}

window.__val=function(o){val=o.val;place=o.place;houseNo=o.houseNo;exact=o.exact;return runValuation();};
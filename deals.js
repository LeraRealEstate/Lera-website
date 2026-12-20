/* Agreed-deal cards: tap a house -> full deal pack (photos, facts, works, money step by step) + lead form */
(function(){
  var cards=document.querySelectorAll('.agd-c[data-k]');if(!cards.length)return;
  var css=
  '.ldm-ov{position:fixed;inset:0;z-index:9998;background:rgba(15,12,9,.76);display:none;align-items:flex-start;justify-content:center;padding:24px 16px;overflow:auto;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}'+
  '.ldm-ov.open{display:flex}'+
  '.ldm{position:relative;background:#F5EFE4;color:#15120E;border-radius:22px;width:min(1120px,100%);font:16px/1.55 "Figtree",system-ui,sans-serif;box-shadow:0 30px 80px -20px rgba(0,0,0,.6);overflow:hidden;margin:auto 0}'+
  '.ldm-x{position:absolute;right:14px;top:14px;z-index:3;width:42px;height:42px;border-radius:50%;border:0;background:rgba(15,12,9,.8);color:#fff;font-size:24px;line-height:1;cursor:pointer}'+
  '.ldm-gal{background:#15120E;display:grid;grid-template-columns:2fr 1fr;gap:4px}'+
  '.ldm-main{position:relative;aspect-ratio:4/3;max-height:520px;width:100%;overflow:hidden}.ldm-main img{width:100%;height:100%;object-fit:cover;display:block}'+
  '.ldm-thumbs{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:4px;max-height:520px}'+
  '.ldm-thumbs button{border:0;padding:0;cursor:pointer;background:#000;overflow:hidden;opacity:.8;min-height:0}.ldm-thumbs button.on,.ldm-thumbs button:hover{opacity:1;outline:3px solid #CFA864;outline-offset:-3px}'+
  '.ldm-thumbs img{width:100%;height:100%;object-fit:cover;display:block}'+
  '.ldm-cnt{position:absolute;left:14px;bottom:14px;font:500 12px "Figtree",sans-serif;background:rgba(15,12,9,.75);color:#F5EFE4;border-radius:999px;padding:6px 11px}'+
  '.ldm-body{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(300px,1fr);gap:36px;padding:32px 36px 40px;align-items:start}'+
  '.ldm-k{font:600 11.5px "Jost",system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#2F8F55;display:inline-flex;gap:8px;align-items:center}.ldm-k::before{content:"";width:8px;height:8px;border-radius:50%;background:#3FAE68}'+
  '.ldm h2{font:400 clamp(28px,3.4vw,40px)/1.08 "Jost",system-ui,sans-serif;letter-spacing:-.02em;margin:10px 0 12px}.ldm h2 span{color:#A9833F}'+
  '.ldm-about{margin:0 0 22px;color:#4a4238;font-size:17px;max-width:62ch}'+
  '.ldm-tiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1px;background:rgba(21,18,14,.12);border-radius:16px;overflow:hidden;margin:0 0 30px}'+
  '.ldm-tiles div{background:#fff;padding:14px}.ldm-tiles dt{font-size:12px;color:#857B6D}.ldm-tiles dd{margin:3px 0 0;font:600 18px "Figtree",sans-serif;font-variant-numeric:tabular-nums}.ldm-tiles dd.g{color:#8A6A2E}'+
  '.ldm h3{font:500 21px "Jost",system-ui,sans-serif;margin:30px 0 12px;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.ldm h3 small{font:400 13px "Figtree",sans-serif;color:#857B6D}'+
  '.ldm-facts{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin:0}.ldm-facts div{background:#fff;border:1px solid rgba(21,18,14,.1);border-radius:12px;padding:10px 12px}.ldm-facts dt{font-size:12px;color:#857B6D}.ldm-facts dd{margin:2px 0 0;font-weight:600}'+
  '.ldm-t{width:100%;border-collapse:collapse;background:#fff;border-radius:14px;overflow:hidden;font-size:15px;font-variant-numeric:tabular-nums}'+
  '.ldm-t td{padding:10px 14px;border-bottom:1px solid rgba(21,18,14,.08);vertical-align:top}.ldm-t td:last-child{text-align:right;white-space:nowrap;font-weight:600}'+
  '.ldm-t tr.sub td{color:#6b6157;font-size:13.5px;padding:6px 14px 6px 28px;font-weight:400}.ldm-t tr.sub td:last-child{font-weight:500}'+
  '.ldm-t tr.tot td{background:#EDE4D4;font-weight:700}.ldm-t tr.hl td{background:#15120E;color:#F5EFE4;font-weight:700}.ldm-t tr.hl td:last-child{color:#E8CB93}'+
  '.ldm-t tr.sec td{background:#FAF6EE;font:600 11.5px "Jost",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#A9833F;padding:9px 14px}'+
  '.ldm-t .neg{color:#F0A096}.ldm-t td.wrap{white-space:normal}'+
  '.ldm-ctl{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin:0 0 12px;font-size:14px;color:#4a4238}'+
  '.ldm-seg{display:inline-flex;background:#EDE4D4;border-radius:999px;padding:3px}.ldm-seg button{border:0;background:transparent;font:600 13px "Figtree",sans-serif;padding:7px 13px;border-radius:999px;cursor:pointer;color:#4a4238}.ldm-seg button[aria-pressed=true]{background:#15120E;color:#F5EFE4}'+
  '.ldm-ctl label{display:inline-flex;gap:8px;align-items:center}.ldm-ctl input{width:70px;font:600 14px "Figtree",sans-serif;padding:7px 9px;border:1.5px solid rgba(21,18,14,.18);border-radius:10px;background:#fff}'+
  '.ldm-comps{list-style:none;margin:0;padding:0;display:grid;gap:8px}.ldm-comps li{background:#fff;border:1px solid rgba(21,18,14,.1);border-radius:12px;padding:10px 14px 10px 38px;position:relative}.ldm-comps li::before{content:"✓";position:absolute;left:14px;color:#2F8F55;font-weight:700}'+
  '.ldm-fine{font-size:12.5px;color:#857B6D;margin:22px 0 0;line-height:1.55}'+
  '.ldm-side{position:sticky;top:12px;display:grid;gap:14px}'+
  '.ldm-card{background:#15120E;color:#F5EFE4;border-radius:20px;padding:24px}'+
  '.ldm-card h4{font:400 26px/1.12 "Jost",system-ui,sans-serif;margin:0 0 8px}.ldm-card h4 em{font-style:normal;color:#E8CB93}'+
  '.ldm-card p{margin:0 0 14px;color:#BDB2A2;font-size:14.5px}'+
  '.ldm-get{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:6px;font-size:14px}.ldm-get li{display:flex;gap:9px;align-items:flex-start}.ldm-get svg{flex:none;width:15px;height:15px;margin-top:3px;fill:none;stroke:#CFA864;stroke-width:2}'+
  '.ldm-f{display:grid;gap:9px}.ldm-f label{display:grid;gap:4px;font-size:12.5px;font-weight:600;color:#D8CDBB}'+
  '.ldm-f input,.ldm-f select{font:16px "Figtree",system-ui,sans-serif;padding:12px 13px;border:1.5px solid rgba(245,239,228,.2);border-radius:12px;background:#221D17;color:#F5EFE4;width:100%;box-sizing:border-box}'+
  '.ldm-f input:focus,.ldm-f select:focus{outline:none;border-color:#CFA864;box-shadow:0 0 0 3px rgba(207,168,100,.3)}.ldm-f [aria-invalid=true]{border-color:#E57368}'+
  '.ldm-btn{appearance:none;border:0;cursor:pointer;font:600 16px/1.2 "Figtree",system-ui,sans-serif;padding:16px 20px;border-radius:999px;background:#CFA864;color:#15120E;margin-top:4px;width:100%}.ldm-btn:hover{background:#E8CB93}'+
  '.ldm-err{color:#F0A096;font-size:13.5px;margin:0;min-height:1px}.ldm-small{font-size:12px!important;color:#9A8F80!important;margin:4px 0 0!important}.ldm-small a{color:inherit}'+
  '.ldm-hp{position:absolute;left:-9999px}'+
  '.ldm-mini{background:#fff;border:1px solid rgba(21,18,14,.1);border-radius:16px;padding:16px 18px;font-size:14px;color:#4a4238}.ldm-mini b{color:#15120E}'+
  '.ldm-bar{display:none}'+
  '@media (max-width:900px){.ldm-body{grid-template-columns:1fr;padding:24px 18px 28px;gap:24px}.ldm-side{position:static}.ldm-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.ldm-tiles div:last-child{grid-column:span 2}'+
  '.ldm-gal{grid-template-columns:1fr}.ldm-main{max-height:none}.ldm-thumbs{grid-template-columns:repeat(4,1fr);grid-auto-rows:64px;max-height:none}.ldm-ov{padding:0}.ldm{border-radius:0;min-height:100%}'+
  '.ldm-t{font-size:14px}.ldm-t td{padding:9px 10px}.ldm-t tr.sub td{padding-left:20px}'+
  '.ldm{overflow:clip}.ldm-bar{display:flex;position:sticky;bottom:0;z-index:5;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:#15120E;box-shadow:0 -8px 24px rgba(0,0,0,.3)}.ldm-bar .ldm-btn{margin:0}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var ov=document.createElement('div');ov.className='ldm-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Deal details');
  document.body.appendChild(ov);
  var last=null,cur=null,ltv=0.8,rate=5.5;
  var LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function gbp(n){var neg=n<0;n=Math.round(Math.abs(n));return(neg?'−':'')+'£'+n.toLocaleString('en-GB')}
  function track(ev,p){try{window.fbq&&fbq('track',ev,p||{})}catch(e){}try{window.gtag&&gtag('event',ev==='Lead'?'generate_lead':ev,p||{})}catch(e){}}
  function row(a,b,cls){return '<tr'+(cls?' class="'+cls+'"':'')+'><td>'+a+'</td><td>'+b+'</td></tr>'}
  function money(d){
    var m=Math.round(ltv*d.v),back=m-d.bridge,left=d.total-m,h='';
    h+=row('Buying it','','sec');
    h+=row('Agreed price',gbp(d.p));
    h+=row('Stamp duty (additional-property rates)',gbp(d.sdlt));
    h+=row('Bridging loan interest (3 months at 1% a month)',gbp(d.bi));
    h+=row('Bridging arrangement fee (1%)',gbp(d.af));
    h+=row('Solicitor and survey',gbp(d.legals));
    if(d.extras.length){h+=row('Auction and legal-pack costs',gbp(d.ex));d.extras.forEach(function(x){h+=row(esc(x[0]),gbp(x[1]),'sub')})}
    h+=row('Works',gbp(d.w));
    h+=row('Lera fee, full service',gbp(d.fee));
    h+=row('ID and compliance checks',gbp(d.comp));
    h+=row('Total cost',gbp(d.total),'tot');
    h+=row('Less the bridging loan (75% of the price)','−'+gbp(d.bridge));
    h+=row('Your cash in',gbp(d.total-d.bridge),'hl');
    h+=row('Refinancing it','','sec');
    h+=row('Estimated value after works',gbp(d.v));
    h+=row('New buy-to-let mortgage ('+Math.round(ltv*100)+'% of value)',gbp(m));
    h+=row('Pays off the bridging loan','−'+gbp(d.bridge));
    h+=row('Comes back to you',gbp(back),'hl');
    h+=row(left>0?'Left in the deal':'All your cash back, plus',gbp(Math.abs(left)),'tot');
    if(d.rent){var mi=Math.round(m*rate/100/12),la=Math.round(d.rent*.15),ins=25,net=d.rent-mi-la-ins;
      h+=row('Each month','','sec');
      h+=row('Rent (our estimate)',gbp(d.rent));
      h+=row('Mortgage interest ('+rate+'%, interest-only)','−'+gbp(mi));
      h+=row('Letting, management and voids (15%)','−'+gbp(la));
      h+=row('Landlord insurance','−'+gbp(ins));
      h+=row('Yours each month',(net<0?'<span class="neg">':'')+gbp(net)+(net<0?'</span>':''),'hl');
      if(left>0&&net>0)h+=row('Yearly return on the cash left in',(net*12/left*100).toFixed(1)+'%');
    }else{h+=row('Each month','','sec');h+='<tr><td>Rent estimate</td><td class="wrap">Being confirmed with local letting agents</td></tr>'}
    return h}
  function render(){var d=cur,ph=d.photos;
    var tiles=[['Agreed price',gbp(d.p)],['Works',gbp(d.w)],['Est. value after',gbp(d.v),'g'],['Your cash in',gbp(d.total-d.bridge)],['Rent estimate',d.rent?gbp(d.rent)+'/mo':'Confirming']];
    ov.innerHTML='<div class="ldm"><button type="button" class="ldm-x" aria-label="Close">×</button>'+
    '<div class="ldm-gal"><div class="ldm-main"><img id="ldm-big" src="/img/deals/'+esc(ph[0])+'.jpg" alt="'+esc(d.ty)+' in '+esc(d.t)+'"><span class="ldm-cnt">'+ph.length+' photos · from the sale listing, before any work</span></div>'+
    '<div class="ldm-thumbs">'+ph.slice(0,4).map(function(p,i){return '<button type="button" data-i="'+i+'" class="'+(i?'':'on')+'" aria-label="Show photo '+(i+1)+'"><img src="/img/deals/'+esc(p)+'.jpg" alt="" loading="lazy"></button>'}).join('')+'</div></div>'+
    '<div class="ldm-body"><div>'+
    '<span class="ldm-k">Offer accepted · '+esc(d.how)+'</span>'+
    '<h2>'+esc(d.ty)+' <span>in '+esc(d.t)+', '+esc(d.c)+'</span></h2><p class="ldm-about">'+esc(d.about)+'</p>'+
    '<dl class="ldm-tiles">'+tiles.map(function(x){return '<div><dt>'+x[0]+'</dt><dd'+(x[2]?' class="g"':'')+'>'+x[1]+'</dd></div>'}).join('')+'</dl>'+
    '<h3>The house</h3><dl class="ldm-facts">'+d.facts.map(function(x){return '<div><dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd></div>'}).join('')+'</dl>'+
    '<h3>The works <small>costed from the listing photos</small></h3><table class="ldm-t">'+d.works.map(function(x){return row(esc(x[0]),gbp(x[1]))}).join('')+row('Total works',gbp(d.w),'tot')+'</table>'+
    '<h3>The money, step by step</h3><div class="ldm-ctl"><span>Refinance at</span><span class="ldm-seg" role="group" aria-label="Mortgage size"><button type="button" data-l="0.75" aria-pressed="'+(ltv===.75)+'">75%</button><button type="button" data-l="0.8" aria-pressed="'+(ltv===.8)+'">80%</button></span><label>Mortgage rate <input id="ldm-rate" type="number" step="0.1" min="1" max="12" value="'+rate+'">%</label></div>'+
    '<table class="ldm-t" id="ldm-money">'+money(d)+'</table>'+
    '<h3>Why the value after works stands up</h3><ul class="ldm-comps">'+d.comps.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'+
    '<p class="ldm-fine">The seller or auctioneer has accepted our offer; until contracts exchange it can still fall through. The value after works, rent and works costs are our estimates, not a valuation or a guarantee: the lender\'s valuer sets the real value, and costs can change. Stamp duty is at additional-property rates. Mortgage terms depend on the lender and on you. This is not financial advice. Property values can go down as well as up.</p>'+
    '</div><aside class="ldm-side" id="ldm-side"><div class="ldm-card"><h4>Want this house, <em>or one like it?</em></h4><p>Leave your details and we\'ll send you the rest of the deal pack, usually the same working day:</p>'+
    '<ul class="ldm-get"><li>'+LOCK+'The full address and the sale listing</li><li>'+LOCK+'The legal pack and our notes on it</li><li>'+LOCK+'Every photo, and the floor plan if there is one</li><li>'+LOCK+'Similar deals in your budget</li></ul>'+
    '<form class="ldm-f" novalidate><label>Full name<input name="name" autocomplete="name" required></label><label>Mobile<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label>'+
    '<label>Budget<select name="budget"><option value="£50k–£100k">£50k–£100k</option><option value="£100k–£200k" selected>£100k–£200k</option><option value="£200k–£400k">£200k–£400k</option><option value="£400k+">£400k+</option></select></label>'+
    '<input class="ldm-hp" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="ldm-err" role="alert"></p><button class="ldm-btn" type="submit">Send me the deal pack →</button>'+
    '<p class="ldm-small">Free, no obligation. We\'ll reply by WhatsApp or email. <a href="/privacy/">Privacy notice</a>.</p></form></div>'+
    '<div class="ldm-mini"><b>We run the whole deal for you:</b> legal, finance, builders, tenant and refinance. You own 100% of the house.</div></aside></div>'+
    '<div class="ldm-bar"><button type="button" class="ldm-btn" id="ldm-jump">Get the full address and legal pack →</button></div></div>';
    ov.querySelector('.ldm-x').onclick=close;
    ov.querySelectorAll('.ldm-thumbs button').forEach(function(b){b.onclick=function(){ov.querySelector('#ldm-big').src='/img/deals/'+ph[+b.dataset.i]+'.jpg';ov.querySelectorAll('.ldm-thumbs button').forEach(function(x){x.classList.toggle('on',x===b)})}});
    ov.querySelectorAll('.ldm-seg button').forEach(function(b){b.onclick=function(){ltv=+b.dataset.l;ov.querySelectorAll('.ldm-seg button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});ov.querySelector('#ldm-money').innerHTML=money(cur)}});
    ov.querySelector('#ldm-rate').addEventListener('input',function(e){var r=parseFloat(e.target.value);if(r>0&&r<20){rate=r;ov.querySelector('#ldm-money').innerHTML=money(cur)}});
    ov.querySelector('#ldm-jump').onclick=function(){var s=ov.querySelector('#ldm-side');s.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(function(){try{s.querySelector('input[name=name]').focus({preventScroll:true})}catch(e){}},500)};
    ov.querySelector('form').addEventListener('submit',submit);
  }
  function setParam(k){try{var u=new URL(location.href);if(k)u.searchParams.set('deal',k);else u.searchParams.delete('deal');history.replaceState(history.state,'',u.pathname+u.search+u.hash)}catch(e){}}
  function show(c){var d=(window.LERA_DEALS||{})[c.dataset.k];if(!d)return;cur=d;last=document.activeElement;render();
    ov.classList.add('open');ov.scrollTop=0;document.documentElement.style.overflow='hidden';
    setTimeout(function(){try{ov.querySelector('.ldm-x').focus({preventScroll:true})}catch(e){}},30);
    track('ViewContent',{content_name:'deal-'+d.k});setParam(d.k)}
  function submit(e){e.preventDefault();var f=e.target,err=f.querySelector('.ldm-err');err.textContent='';
    var n=f.name.value.trim(),ph=f.phone.value.trim(),em=f.email.value.trim();[f.name,f.phone,f.email].forEach(function(i){i.removeAttribute('aria-invalid')});
    if(n.length<2){f.name.setAttribute('aria-invalid','true');err.textContent='Enter your full name.';f.name.focus();return}
    if(ph.replace(/\D/g,'').length<10){f.phone.setAttribute('aria-invalid','true');err.textContent='Enter a mobile number with at least 10 digits.';f.phone.focus();return}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){f.email.setAttribute('aria-invalid','true');err.textContent='Enter a valid email address, like name@example.com.';f.email.focus();return}
    if(f._honey.value)return;
    var d={deal:cur.t+', '+cur.c+' ('+cur.ty+', agreed at '+gbp(cur.p)+')',interest:'btl',budget:f.budget.value,name:n,email:em,phone:ph};
    if(window.leraSendLead)window.leraSendLead(d);
    var card=ov.querySelector('.ldm-card');
    card.innerHTML='<h4>Thanks, '+esc(n.split(' ')[0])+'. <em>It\'s on its way.</em></h4><p>We\'ll send the full deal pack for the '+esc(cur.t)+' house by WhatsApp or email, usually the same working day.</p><p>Want to go through the numbers together, and hear about the other houses we\'re agreeing? Book a free 15-minute call.</p><button type="button" class="ldm-btn" id="ldm-book">Book a free call →</button>';
    ov.querySelector('#ldm-book').onclick=function(){close();window.leraBookPrefill&&window.leraBookPrefill(d,true)};
    var bar=ov.querySelector('.ldm-bar');bar&&bar.remove();
  }
  function close(){ov.classList.remove('open');ov.innerHTML='';document.documentElement.style.overflow='';setParam('');try{last&&last.focus()}catch(e){}}
  ov.addEventListener('click',function(e){if(e.target===ov)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('open'))close()});
  Array.prototype.forEach.call(cards,function(c){
    c.addEventListener('click',function(e){if(e.target.closest('a,button'))return;show(c)});
    c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(c)}});
  });
  // open a deal straight from a link like /?deal=bungay (for ads and WhatsApps)
  try{var k=new URLSearchParams(location.search).get('deal');if(k){var c=document.querySelector('.agd-c[data-k="'+k.replace(/[^a-z-]/g,'')+'"]');if(c)setTimeout(function(){show(c)},300)}}catch(e){}
})();

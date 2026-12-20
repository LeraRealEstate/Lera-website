/* Lera booking: a "Book a free call" modal used on the homepage and the buy-to-let page.
   Any element with [data-book] opens it. Optional data-book="btl" / "hmo" pre-selects the interest.
   Leads and bookings go to the same Apps Script as the guide pages (action=call, then action=book). */
(function(){
  if(window.__leraBook) return; window.__leraBook = true;
  var EXEC='https://script.google.com/macros/s/AKfycbwf4waOlLXySLCoR7IFVy3cJHCbqOMoZ5qeJWeJf18i86S0RIgxJm7H0Po8dwNDGIAy/exec', KEY='lera-7Qm4xV9pT2';
  var css=''+
  '.lb-ov{position:fixed;inset:0;z-index:1000;background:rgba(15,12,9,.72);backdrop-filter:blur(6px);display:none;align-items:flex-end;justify-content:center;padding:0}'+
  '.lb-ov.open{display:flex}'+
  '@media(min-width:640px){.lb-ov{align-items:center;padding:24px}}'+
  '.lb-sh{position:relative;width:100%;max-width:560px;max-height:calc(100dvh - 16px);overflow:auto;background:#FBF7F0;color:#1A140D;border-radius:24px 24px 0 0;padding:28px max(20px,env(safe-area-inset-left,0px)) calc(24px + env(safe-area-inset-bottom,0px));font:400 16px/1.5 Figtree,system-ui,sans-serif;box-shadow:0 40px 100px -30px rgba(0,0,0,.6);animation:lbUp .28s cubic-bezier(.2,.7,.2,1)}'+
  '@media(min-width:640px){.lb-sh{border-radius:26px;padding:34px 36px 30px}}'+
  '@keyframes lbUp{from{transform:translateY(24px);opacity:.4}to{transform:none;opacity:1}}'+
  '.lb-x{position:absolute;right:14px;top:12px;width:40px;height:40px;border-radius:50%;border:0;background:#EFE6D8;color:#1A140D;font-size:22px;cursor:pointer;line-height:1}'+
  '.lb-prog{display:flex;gap:6px;margin:0 50px 18px 0}.lb-prog i{flex:1;height:4px;border-radius:4px;background:#E8DDCC}.lb-prog i.on{background:linear-gradient(90deg,#E8CB93,#C49A55)}'+
  '.lb-k{font:600 11.5px Figtree,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#9B7330;margin:0 0 6px}'+
  '.lb-sh h2{font:500 clamp(24px,4vw,30px)/1.15 Jost,system-ui,sans-serif;margin:0 0 6px;letter-spacing:-.01em}'+
  '.lb-sub{color:#6E6357;margin:0 0 18px;font-size:15px}'+
  '.lb-tiles{display:grid;gap:10px}.lb-tiles.two{grid-template-columns:1fr 1fr}'+
  '.lb-tile{text-align:left;border:1.5px solid #E8DDCC;background:#fff;border-radius:16px;padding:16px 18px;cursor:pointer;font:500 17px Jost,sans-serif;color:#1A140D;display:grid;gap:2px;transition:border-color .15s,transform .15s}'+
  '.lb-tile small{font:400 13.5px Figtree,sans-serif;color:#6E6357}'+
  '.lb-tile:hover{border-color:#CFA864}.lb-tile[aria-pressed=true]{border-color:#9B7330;background:#FFF8EC}'+
  '.lb-f{display:grid;gap:6px;margin-bottom:12px}.lb-f label{font-size:14px;font-weight:600}'+
  '.lb-f input{font:400 17px Figtree,sans-serif;padding:14px 16px;border-radius:12px;border:1.5px solid #E8DDCC;background:#fff;color:#1A140D;width:100%;box-sizing:border-box}'+
  '.lb-f input:focus{outline:none;border-color:#9B7330;box-shadow:0 0 0 3px rgba(207,168,100,.3)}'+
  '.lb-f input[aria-invalid=true]{border-color:#B3261E}'+
  '.lb-err{color:#B3261E;font-size:14px;min-height:20px;margin:0 0 8px}'+
  '.lb-btn{width:100%;border:0;border-radius:999px;padding:17px 24px;background:linear-gradient(135deg,#E8CB93,#C49A55);color:#17110A;font:600 16px Figtree,sans-serif;cursor:pointer;box-shadow:0 12px 30px -12px rgba(207,168,100,.8)}'+
  '.lb-btn[disabled]{opacity:.45;cursor:default;box-shadow:none}'+
  '.lb-back{background:none;border:0;color:#6E6357;font:500 14px Figtree,sans-serif;cursor:pointer;margin-top:12px;padding:6px 0}'+
  '.lb-priv{font-size:12.5px;color:#6E6357;margin:12px 0 0}.lb-priv a{color:#9B7330}'+
  '.lb-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}'+
  '.lb-lab{font-size:13px;font-weight:600;color:#6E6357;margin:16px 0 8px;letter-spacing:.02em}'+
  '.lb-days{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin}'+
  '.lb-day{flex:none;min-width:64px;border:1.5px solid #E8DDCC;background:#fff;border-radius:14px;padding:8px 6px;cursor:pointer;display:grid;justify-items:center;font:400 12px Figtree,sans-serif;color:#6E6357}'+
  '.lb-day b{font:500 20px/1.1 Jost,sans-serif;color:#1A140D}.lb-day.on{border-color:#9B7330;background:#FFF8EC}'+
  '.lb-times{display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:8px}'+
  '.lb-time{border:1.5px solid #E8DDCC;background:#fff;border-radius:12px;padding:11px 4px;cursor:pointer;font:500 15px Figtree,sans-serif;color:#1A140D}.lb-time.on{background:#1A140D;color:#FBF7F0;border-color:#1A140D}'+
  '.lb-sum{margin:18px 0 12px;padding:14px 16px;border-radius:14px;background:#F2E8D8;font-size:14.5px}'+
  '.lb-msg{padding:20px 0;color:#6E6357;text-align:center}'+
  '.lb-warn{background:#FCE8E6;color:#8C1D18;padding:10px 14px;border-radius:12px;font-size:14px}'+
  '.lb-ok{text-align:center;display:grid;gap:10px;justify-items:center;padding-top:6px}'+
  '.lb-tick{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#E8CB93,#C49A55);display:grid;place-items:center}.lb-tick svg{width:30px;height:30px;stroke:#17110A;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}'+
  '.lb-when{display:flex;gap:14px;align-items:center;text-align:left;background:#fff;border:1px solid #E8DDCC;border-radius:16px;padding:14px 16px;width:100%;box-sizing:border-box}'+
  '.lb-when b{display:block;font:500 17px Jost,sans-serif}.lb-when span{font-size:14px;color:#6E6357}'+
  '.lb-next{text-align:left;width:100%;font-size:14.5px;color:#3d342a;margin:4px 0 0;padding-left:20px}.lb-next li{margin-bottom:6px}'+
  '.lb-spin{width:28px;height:28px;border-radius:50%;border:3px solid #E8DDCC;border-top-color:#9B7330;animation:lbSp 0.8s linear infinite;margin:10px auto}@keyframes lbSp{to{transform:rotate(360deg)}}'+
  '.lb-trust{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:16px;font-size:12.5px;color:#6E6357}.lb-trust b{color:#CFA864;letter-spacing:2px}'+
  '@media(prefers-reduced-motion:reduce){.lb-sh{animation:none}.lb-spin{animation-duration:3s}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var ov=document.createElement('div');ov.className='lb-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Book a free call');
  ov.innerHTML='<div class="lb-sh"><button type="button" class="lb-x" aria-label="Close">×</button><div class="lb-prog" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div id="lb-body"></div></div>';
  document.body.appendChild(ov);
  var body=ov.querySelector('#lb-body'),prog=ov.querySelectorAll('.lb-prog i'),last=null;
  var S={interest:'',budget:'',name:'',email:'',phone:'',type:'video',days:[],day:0,time:''};

  function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function track(ev,p){try{window.fbq&&fbq('track',ev,p||{})}catch(e){}try{window.gtag&&gtag('event',ev==='Lead'?'generate_lead':ev==='Schedule'?'book_call':ev,p||{})}catch(e){}try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:'lera_'+ev.toLowerCase()},p||{}))}catch(e){}}
  function utm(k){try{var v=new URLSearchParams(location.search).get(k);if(v){sessionStorage.setItem('lera-'+k,v);return v}return sessionStorage.getItem('lera-'+k)||''}catch(e){return ''}}
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid'].forEach(utm);
  function setProg(n){for(var i=0;i<prog.length;i++)prog[i].classList.toggle('on',i<n)}
  function fmtT(iso){return new Date(iso).toLocaleTimeString('en-GB',{timeZone:'Europe/London',hour:'numeric',minute:'2-digit',hour12:true}).replace(' ','').toLowerCase()}
  function fmtD(iso){return new Date(iso).toLocaleDateString('en-GB',{timeZone:'Europe/London',weekday:'long',day:'numeric',month:'long'})}
  function focusFirst(){setTimeout(function(){var f=body.querySelector('button.lb-tile,input,.lb-day');f&&f.focus()},60)}
  var LBL={btl:'Buy-to-let',hmo:'HMO',unsure:'Not sure yet'};

  function step1(){setProg(1);
    body.innerHTML='<p class="lb-k">Free 15-minute call</p><h2>What would you like to invest in?</h2><p class="lb-sub">So we can match you with the right expert and deals.</p>'+
    '<div class="lb-tiles">'+
    '<button type="button" class="lb-tile" data-v="btl">Buy-to-let houses<small>From about £50k. Buy below value, refurbish, refinance and let.</small></button>'+
    '<button type="button" class="lb-tile" data-v="hmo">An HMO conversion<small>Higher income per house, a bigger project we manage for you.</small></button>'+
    '<button type="button" class="lb-tile" data-v="unsure">Not sure yet<small>We\'ll help you work out what fits your budget and goals.</small></button></div>'+
    '<div class="lb-trust"><span><b>★★★★★</b> 5.0 on Google</span><span>No obligation</span><span>Video or phone</span></div>';
    tiles(function(v){S.interest=v;step2()});focusFirst()}
  function step2(){setProg(2);
    body.innerHTML='<p class="lb-k">Step 2 of 4</p><h2>Roughly how much could you invest?</h2><p class="lb-sub">Including your deposit and costs. A rough idea is fine.</p>'+
    '<div class="lb-tiles two">'+
    '<button type="button" class="lb-tile" data-v="£50k–£100k">£50k–£100k<small>One buy-to-let</small></button>'+
    '<button type="button" class="lb-tile" data-v="£100k–£200k">£100k–£200k<small>A few buy-to-lets</small></button>'+
    '<button type="button" class="lb-tile" data-v="£200k–£400k">£200k–£400k<small>An HMO, or several BTLs</small></button>'+
    '<button type="button" class="lb-tile" data-v="£400k+">£400k+<small>A portfolio</small></button></div>'+
    '<button type="button" class="lb-back">← Back</button>';
    tiles(function(v){S.budget=v;step3()});body.querySelector('.lb-back').onclick=step1;focusFirst()}
  function tiles(cb){[].forEach.call(body.querySelectorAll('.lb-tile'),function(t){t.setAttribute('aria-pressed','false');t.onclick=function(){[].forEach.call(body.querySelectorAll('.lb-tile'),function(x){x.setAttribute('aria-pressed','false')});t.setAttribute('aria-pressed','true');setTimeout(function(){cb(t.dataset.v)},150)}})}
  function step3(){setProg(3);
    body.innerHTML='<p class="lb-k">Step 3 of 4</p><h2>Who should we speak to?</h2><p class="lb-sub">Then pick a time that suits you.</p>'+
    '<form id="lb-form" novalidate autocomplete="on">'+
    '<div class="lb-f"><label for="lb-name">Full name</label><input id="lb-name" name="name" autocomplete="name" autocapitalize="words" value="'+esc(S.name)+'"></div>'+
    '<div class="lb-f"><label for="lb-email">Email</label><input id="lb-email" name="email" type="email" inputmode="email" autocomplete="email" value="'+esc(S.email)+'"></div>'+
    '<div class="lb-f"><label for="lb-phone">Mobile number</label><input id="lb-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="07…" value="'+esc(S.phone)+'"></div>'+
    '<input class="lb-hp" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">'+
    '<p class="lb-err" id="lb-err" role="alert"></p><button class="lb-btn" type="submit">Continue to pick a time →</button>'+
    '<p class="lb-priv">By continuing you agree that Lera Real Estate may contact you by phone, WhatsApp or email about property investments. We never share your details. <a href="/privacy/" target="_blank" rel="noopener">Privacy</a></p></form>'+
    '<button type="button" class="lb-back">← Back</button>';
    body.querySelector('.lb-back').onclick=step2;
    body.querySelector('#lb-form').onsubmit=function(e){e.preventDefault();var f=e.target,err=body.querySelector('#lb-err');
      var n=f.name.value.trim(),em=f.email.value.trim(),ph=f.phone.value.trim();[f.name,f.email,f.phone].forEach(function(i){i.removeAttribute('aria-invalid')});
      if(n.length<2){f.name.setAttribute('aria-invalid','true');err.textContent='Enter your full name.';f.name.focus();return}
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){f.email.setAttribute('aria-invalid','true');err.textContent='Enter a valid email address, like name@example.com.';f.email.focus();return}
      if(ph.replace(/\D/g,'').length<10){f.phone.setAttribute('aria-invalid','true');err.textContent='Enter a mobile number with at least 10 digits.';f.phone.focus();return}
      if(f._honey.value)return;S.name=n;S.email=em;S.phone=ph;sendLead();step4()};
    focusFirst()}
  function common(sc){sc.append('key',KEY);sc.append('name',S.name);sc.append('email',S.email);sc.append('phone',S.phone);sc.append('budget',S.budget);sc.append('interest',LBL[S.interest]||'');
    ['utm_source','utm_campaign','utm_content','utm_term','gclid','fbclid'].forEach(function(k){var v=utm(k);if(v)sc.append(k,v)});sc.append('page',location.pathname);sc.append('url',location.href);
    if(S.verified)sc.append('phone_verified',S.verified);if(S.deal){sc.append('deal',S.deal);sc.append('alert','HOT LEAD: Wants full details of '+S.deal+' – '+S.name+' – '+S.budget);sc.append('timeline','Asked for full details: '+S.deal+' ('+(LBL[S.interest]||'')+')')}else{sc.append('alert','HOT LEAD: Call request – '+(LBL[S.interest]||'')+' – '+S.name+' – '+S.budget);sc.append('timeline','Interested in: '+(LBL[S.interest]||''))}return sc}
  function sendLead(){try{var sc=common(new URLSearchParams());sc.append('action','call');fetch(EXEC,{method:'POST',mode:'no-cors',keepalive:true,body:sc}).catch(function(){})}catch(e){}
    track('Lead',{content_name:'book-call-'+S.interest,value:1,currency:'GBP'})}
  function step4(msg){setProg(4);body.innerHTML='<p class="lb-k">Step 4 of 4</p><h2>Pick a time for your call.</h2><p class="lb-sub">A free 15-minute call with our founder, Akiva. UK time.</p><div id="lb-cal"><div class="lb-spin" aria-hidden="true"></div><p class="lb-msg">Finding free times…</p></div>';
    S.time='';fetch(EXEC+'?action=slots&t='+Date.now()).then(function(r){return r.json()}).then(function(d){S.days=(d&&d.days)||[];S.day=0;
      if(!S.days.length){cal().innerHTML='<p class="lb-msg">No times are free online right now. We\'ll call you on '+esc(S.phone)+' within one working day to arrange one.</p>';return}renderCal(msg)})
    .catch(function(){cal().innerHTML='<p class="lb-msg">The calendar didn\'t load. We have your details and will call you on '+esc(S.phone)+' within one working day. <br><br><button type="button" class="lb-back" id="lb-retry">Try loading times again</button></p>';var r=body.querySelector('#lb-retry');r&&(r.onclick=function(){step4()})})}
  function cal(){return body.querySelector('#lb-cal')}
  function renderCal(msg){var d=S.days[S.day];
    var h=(msg?'<p class="lb-warn">'+msg+'</p>':'')+'<p class="lb-lab">How would you like to talk?</p><div class="lb-tiles two">'+
      '<button type="button" class="lb-tile" data-c="video" aria-pressed="'+(S.type==='video')+'">Video call<small>Google Meet. We can show you deals.</small></button>'+
      '<button type="button" class="lb-tile" data-c="phone" aria-pressed="'+(S.type==='phone')+'">Phone call<small>We call your mobile.</small></button></div>'+
      '<p class="lb-lab">Choose a day</p><div class="lb-days">'+S.days.map(function(x,i){var p=String(x.label||'').split(' ');return '<button type="button" class="lb-day'+(i===S.day?' on':'')+'" data-d="'+i+'">'+esc(p[0]||'')+'<b>'+esc(p[1]||'')+'</b>'+esc(p[2]||'')+'</button>'}).join('')+'</div>'+
      '<p class="lb-lab">Choose a time</p><div class="lb-times">'+((d&&d.times)||[]).map(function(t){return '<button type="button" class="lb-time'+(t===S.time?' on':'')+'" data-t="'+esc(t)+'">'+fmtT(t)+'</button>'}).join('')+'</div>'+
      '<div class="lb-sum">'+(S.time?'<b>'+fmtD(S.time)+' at '+fmtT(S.time)+'</b><br>'+(S.type==='video'?'Video call. We\'ll email you the link.':'We\'ll call you on '+esc(S.phone)+'.'):'Pick a time above.')+'</div>'+
      '<button type="button" class="lb-btn" id="lb-book"'+(S.time?'':' disabled')+'>Confirm my free call</button>';
    cal().innerHTML=h;
    [].forEach.call(cal().querySelectorAll('[data-c]'),function(b){b.onclick=function(){S.type=b.dataset.c;renderCal()}});
    [].forEach.call(cal().querySelectorAll('.lb-day'),function(b){b.onclick=function(){S.day=+b.dataset.d;S.time='';renderCal()}});
    [].forEach.call(cal().querySelectorAll('.lb-time'),function(b){b.onclick=function(){S.time=b.dataset.t;renderCal();var bk=body.querySelector('#lb-book');bk&&bk.scrollIntoView({block:'nearest'})}});
    body.querySelector('#lb-book').onclick=book}
  function book(){var b=body.querySelector('#lb-book');b.disabled=true;b.textContent='Booking your call…';
    var sc=common(new URLSearchParams());sc.append('action','book');sc.append('type',S.type);sc.append('start',S.time);
    fetch(EXEC,{method:'POST',body:sc}).then(function(r){return r.json()}).then(function(res){
      if(res&&res.ok){track('Schedule',{content_name:'book-call-'+S.interest});done()}else step4('Sorry, that time has just gone. Please pick another.')})
    .catch(function(){b.disabled=false;b.textContent='Confirm my free call';var w=document.createElement('p');w.className='lb-warn';w.textContent='Something went wrong. Please try again.';b.parentNode.insertBefore(w,b)})}
  function done(){setProg(4);var first=S.name.split(' ')[0],v=S.type==='video';
    body.innerHTML='<div class="lb-ok"><div class="lb-tick"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></div><p class="lb-k">You\'re booked in</p><h2>Speak soon, '+esc(first)+'.</h2>'+
      '<div class="lb-when"><div><b>'+fmtD(S.time)+'</b><span>'+fmtT(S.time)+' · 15 minutes · '+(v?'Google Meet video call':'We\'ll call '+esc(S.phone))+'</span></div></div>'+
      '<ol class="lb-next"><li>A calendar invite'+(v?' with your Google Meet link':'')+' is on its way to <b>'+esc(S.email)+'</b> from info@lera-realestate.com.</li><li>On the call, tell us your budget, areas and goals. We\'ll show you how we\'d find a deal that fits.</li></ol>'+
      '<button type="button" class="lb-btn" id="lb-close2">Done</button></div>';
    body.querySelector('#lb-close2').onclick=close}

  function open(pre){S.deal='';S.verified='';last=document.activeElement;ov.classList.add('open');document.documentElement.style.overflow='hidden';
    if(pre&&LBL[pre]){S.interest=pre;step2()}else step1();track('OpenBooking',{})}
  function close(){ov.classList.remove('open');document.documentElement.style.overflow='';try{last&&last.focus()}catch(e){}}
  ov.querySelector('.lb-x').onclick=close;
  ov.addEventListener('click',function(e){if(e.target===ov)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('open'))close()});
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-book]');if(t){e.preventDefault();e.stopPropagation();open(t.getAttribute('data-book'))}},true);
  window.leraBook=open;
  // used by the homepage form: details already given, so send the lead and go straight to the calendar
  window.leraBookPrefill=function(d,again){S.deal=d.deal||'';S.verified=d.verified||'';S.interest=d.interest||'unsure';S.budget=d.budget||'';S.name=d.name||'';S.email=d.email||'';S.phone=d.phone||'';
    last=document.activeElement;ov.classList.add('open');document.documentElement.style.overflow='hidden';if(!again)sendLead();step4()};
  window.leraSendLead=function(d){S.deal=d.deal||'';S.verified=d.verified||'';S.interest=d.interest||'unsure';S.budget=d.budget||'';S.name=d.name||'';S.email=d.email||'';S.phone=d.phone||'';sendLead()};
  try{if(/[?&]book=1/.test(location.search)||location.hash==='#book')setTimeout(function(){open()},400)}catch(e){}
})();

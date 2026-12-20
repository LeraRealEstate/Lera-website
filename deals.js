/* Agreed-deal cards: tap a house -> "get the full details" pop-up that captures the lead */
(function(){
  var cards=document.querySelectorAll('.agd-c[data-k]');if(!cards.length)return;
  var css='.ldm-ov{position:fixed;inset:0;z-index:9998;background:rgba(15,12,9,.72);display:none;align-items:center;justify-content:center;padding:16px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}'+
  '.ldm-ov.open{display:flex}'+
  '.ldm{position:relative;background:#F5EFE4;color:#15120E;border-radius:22px;width:min(920px,100%);max-height:calc(100dvh - 32px);overflow:auto;display:grid;grid-template-columns:1fr 1fr;font:16px/1.55 "Figtree",system-ui,sans-serif;box-shadow:0 30px 80px -20px rgba(0,0,0,.6)}'+
  '.ldm-x{position:absolute;right:12px;top:12px;z-index:2;width:40px;height:40px;border-radius:50%;border:0;background:rgba(15,12,9,.75);color:#fff;font-size:22px;line-height:1;cursor:pointer}'+
  '.ldm-l{background:#15120E;color:#F5EFE4;display:flex;flex-direction:column}'+
  '.ldm-l img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}'+
  '.ldm-li{padding:20px 22px 24px;display:grid;gap:6px}'+
  '.ldm-k{font:600 11px "Jost",system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#7FE0A2}'+
  '.ldm-l h2{font:400 26px/1.15 "Jost",system-ui,sans-serif;margin:0}'+
  '.ldm-n{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:rgba(245,239,228,.14);border-radius:12px;overflow:hidden;margin:8px 0 4px}'+
  '.ldm-n div{background:#1F1A13;padding:10px 12px}.ldm-n dt{font-size:11.5px;color:#BDB2A2}.ldm-n dd{margin:2px 0 0;font-weight:600;font-variant-numeric:tabular-nums}.ldm-n dd.g{color:#E8CB93}'+
  '.ldm-lk{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:7px;font-size:14px}'+
  '.ldm-lk li{display:flex;justify-content:space-between;gap:12px;border-bottom:1px dashed rgba(245,239,228,.14);padding-bottom:7px}'+
  '.ldm-lk b{filter:blur(5px);user-select:none;color:#E8CB93;font-weight:600}'+
  '.ldm-r{padding:28px 26px}'+
  '.ldm-r h3{font:400 28px/1.1 "Jost",system-ui,sans-serif;margin:0 0 8px}.ldm-r h3 em{font-style:normal;color:#A9833F}'+
  '.ldm-r p{margin:0 0 16px;color:#5a5046;font-size:15px}'+
  '.ldm-f{display:grid;gap:10px}'+
  '.ldm-f label{display:grid;gap:4px;font-size:13px;font-weight:600;color:#4a4238}'+
  '.ldm-f input,.ldm-f select{font:16px "Figtree",system-ui,sans-serif;padding:13px 14px;border:1.5px solid rgba(21,18,14,.18);border-radius:12px;background:#fff;color:#15120E;width:100%;box-sizing:border-box}'+
  '.ldm-f input:focus,.ldm-f select:focus{outline:none;border-color:#A9833F;box-shadow:0 0 0 3px rgba(207,168,100,.3)}'+
  '.ldm-f [aria-invalid=true]{border-color:#B3261E}'+
  '.ldm-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
  '.ldm-btn{appearance:none;border:0;cursor:pointer;font:600 16px/1 "Figtree",system-ui,sans-serif;padding:17px 22px;border-radius:999px;background:#CFA864;color:#15120E;margin-top:4px}.ldm-btn:hover{background:#E8CB93}'+
  '.ldm-btn.ink{background:#15120E;color:#F5EFE4}'+
  '.ldm-err{color:#B3261E;font-size:14px;min-height:1px;margin:0}'+
  '.ldm-fine{font-size:12px!important;color:#857B6D!important;margin:6px 0 0!important}.ldm-fine a{color:inherit}'+
  '.ldm-hp{position:absolute;left:-9999px}'+
  '@media (max-width:720px){.ldm{grid-template-columns:1fr}.ldm-lk{display:none}.ldm-l h2{font-size:22px}.ldm-li{padding:16px 18px 18px}.ldm-l img{aspect-ratio:16/9}.ldm-r{padding:22px 20px}.ldm-2{grid-template-columns:1fr}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var ov=document.createElement('div');ov.className='ldm-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Property details');
  document.body.appendChild(ov);
  var last=null,cur=null;
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function track(ev,p){try{window.fbq&&fbq('track',ev,p||{})}catch(e){}try{window.gtag&&gtag('event',ev==='Lead'?'generate_lead':ev,p||{})}catch(e){}}
  function show(c){
    cur={k:c.dataset.k,t:c.dataset.t,c:c.dataset.c,ty:c.dataset.ty,p:c.dataset.p,w:c.dataset.w,v:c.dataset.v,how:c.dataset.how};
    last=document.activeElement;
    ov.innerHTML='<div class="ldm"><button type="button" class="ldm-x" aria-label="Close">×</button>'+
    '<div class="ldm-l"><img src="/img/deals/'+esc(cur.k)+'.jpg" alt=""><div class="ldm-li"><span class="ldm-k">● Offer accepted · '+esc(cur.how)+'</span><h2>'+esc(cur.ty)+'<br>in '+esc(cur.t)+', '+esc(cur.c)+'</h2>'+
    '<dl class="ldm-n"><div><dt>Agreed at</dt><dd>'+esc(cur.p)+'</dd></div><div><dt>Works</dt><dd>'+esc(cur.w)+'</dd></div><div><dt>Est. value after</dt><dd class="g">'+esc(cur.v)+'</dd></div></dl>'+
    '<ul class="ldm-lk" aria-label="Details we will send you"><li>Full address and listing<b aria-hidden="true">12 Sample Rd</b></li><li>Expected rent<b aria-hidden="true">£000 pcm</b></li><li>Cash you\'d need<b aria-hidden="true">£00,000</b></li><li>Money back at refinance<b aria-hidden="true">£00,000</b></li><li>Legal pack notes and costs<b aria-hidden="true">Read</b></li></ul></div></div>'+
    '<div class="ldm-r"><h3>Get the full details, <em>free.</em></h3><p>We\'ll send you the address, rent, cash needed and our full numbers for this house, and similar deals in your budget.</p>'+
    '<form class="ldm-f" novalidate><label>Full name<input name="name" autocomplete="name" required></label><div class="ldm-2"><label>Mobile<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label></div>'+
    '<label>Budget<select name="budget"><option value="£50k–£100k">£50k–£100k</option><option value="£100k–£200k" selected>£100k–£200k</option><option value="£200k–£400k">£200k–£400k</option><option value="£400k+">£400k+</option></select></label>'+
    '<input class="ldm-hp" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="ldm-err" role="alert"></p><button class="ldm-btn" type="submit">Send me the full details →</button>'+
    '<p class="ldm-fine">Free, no obligation. We\'ll be in touch by WhatsApp or email. See our <a href="/privacy/">privacy notice</a>.</p></form></div></div>';
    ov.classList.add('open');document.documentElement.style.overflow='hidden';
    ov.querySelector('.ldm-x').onclick=close;
    ov.querySelector('form').addEventListener('submit',submit);
    setTimeout(function(){try{ov.querySelector('input[name=name]').focus({preventScroll:true})}catch(e){}},50);
    track('ViewContent',{content_name:'deal-'+cur.k});
  }
  function submit(e){e.preventDefault();var f=e.target,err=f.querySelector('.ldm-err');err.textContent='';
    var n=f.name.value.trim(),ph=f.phone.value.trim(),em=f.email.value.trim();[f.name,f.phone,f.email].forEach(function(i){i.removeAttribute('aria-invalid')});
    if(n.length<2){f.name.setAttribute('aria-invalid','true');err.textContent='Enter your full name.';f.name.focus();return}
    if(ph.replace(/\D/g,'').length<10){f.phone.setAttribute('aria-invalid','true');err.textContent='Enter a mobile number with at least 10 digits.';f.phone.focus();return}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){f.email.setAttribute('aria-invalid','true');err.textContent='Enter a valid email address, like name@example.com.';f.email.focus();return}
    if(f._honey.value)return;
    var d={deal:cur.t+', '+cur.c+' ('+cur.ty+', agreed at '+cur.p+')',interest:'btl',budget:f.budget.value,name:n,email:em,phone:ph};
    if(window.leraSendLead)window.leraSendLead(d);
    var first=esc(n.split(' ')[0]);
    ov.querySelector('.ldm-r').innerHTML='<h3>Thanks, '+first+'. <em>It\'s on its way.</em></h3><p>We\'ll send the full details of the '+esc(cur.t)+' house to you by WhatsApp or email, usually the same working day.</p><p>Want to go through it together, and hear about the other deals we\'re agreeing? Book a free 15-minute call.</p><button type="button" class="ldm-btn ink" id="ldm-book">Book a free call →</button>';
    ov.querySelector('#ldm-book').onclick=function(){close();window.leraBookPrefill&&window.leraBookPrefill(d,true)};
  }
  function close(){ov.classList.remove('open');ov.innerHTML='';document.documentElement.style.overflow='';try{last&&last.focus()}catch(e){}}
  ov.addEventListener('click',function(e){if(e.target===ov)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('open'))close()});
  Array.prototype.forEach.call(cards,function(c){
    c.addEventListener('click',function(e){if(e.target.closest('a,button'))return;show(c)});
    c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(c)}});
  });
})();

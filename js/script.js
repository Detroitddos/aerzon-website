/* Aerzon website behaviour (plain JavaScript, no libraries)
   Order: scroll reveal, dropdowns, hero slideshow, count-up, lightbox, duct size finder, quote form. */
(function(){try{
  /* CONFIG: WhatsApp number with country code, no + or spaces */
  var NUM='919266959593';
  /* ===== Custom dropdowns (service list, sheet thickness) ===== */
  [].slice.call(document.querySelectorAll('.dd')).forEach(function(d){
    var b=d.querySelector('.ddb'),v=d.querySelector('.ddv'),ul=d.querySelector('.ddl'),os=[].slice.call(ul.querySelectorAll('[role=option]')),idx=0;
    function set(i,fire){idx=i;os.forEach(function(o,k){o.setAttribute('aria-selected',k===i?'true':'false')});v.textContent=os[i].getAttribute('data-l')||os[i].getAttribute('data-v');d.dataset.val=os[i].getAttribute('data-v');if(fire)d.dispatchEvent(new Event('input',{bubbles:true}))}
    function open(){d.classList.add('open');b.setAttribute('aria-expanded','true');os[idx].focus({preventScroll:true});setTimeout(function(){try{d.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}},60)}
    function close(f){d.classList.remove('open');b.setAttribute('aria-expanded','false');if(f)b.focus()}
    os.forEach(function(o,k){o.tabIndex=-1;o.addEventListener('click',function(){set(k,true);close(true)});o.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();os[Math.min(k+1,os.length-1)].focus()}else if(e.key==='ArrowUp'){e.preventDefault();os[Math.max(k-1,0)].focus()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();set(k,true);close(true)}else if(e.key==='Escape'){close(true)}else if(e.key==='Tab'){close(false)}})});
    b.addEventListener('click',function(){if(d.classList.contains('open'))close(false);else open()});
    document.addEventListener('click',function(e){if(!d.contains(e.target))close(false)});
    var i0=os.map(function(o){return o.getAttribute('data-v')}).indexOf(d.dataset.val);set(i0<0?0:i0,false);
  });
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(e){io.observe(e)})}else{rv.forEach(function(e){e.classList.add('in')})}
  /* ===== Hero slideshow =====
     Built from gallery cards in index.html that have data-hero="Caption" and data-order="1..n".
     To change the slideshow, add/remove/reorder those attributes. No change needed here. */
  var fr=document.querySelector('.fr'),first=fr.querySelector('img'),hc=document.getElementById('hc'),pgb=document.getElementById('pgb');
  var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var heroCards=[].slice.call(document.querySelectorAll('.gc[data-hero]')).sort(function(a,b){return (+a.dataset.order||99)-(+b.dataset.order||99)});
  if(heroCards.length>1&&pgb){
    var sl=[],segs=[],heroCur=0,heroTimer=null;
    heroCards.forEach(function(c,k){
      var src=c.querySelector('img'),im=k===0?first:document.createElement('img');
      im.className='sl';im.alt=src.alt;im.src=src.getAttribute('src');
      if(k>0)fr.insertBefore(im,pgb);
      sl.push(im);
      var i=document.createElement('i');i.appendChild(document.createElement('b'));pgb.appendChild(i);segs.push(i);
    });
    sl[0].classList.add('on');hc.textContent=heroCards[0].dataset.hero;
    function heroGo(n){
      sl[heroCur].classList.remove('on');heroCur=(n+sl.length)%sl.length;sl[heroCur].classList.add('on');
      segs.forEach(function(s,k){s.className=k<heroCur?'done':''});void pgb.offsetWidth;segs[heroCur].className='heroCur';
      hc.style.opacity=0;setTimeout(function(){hc.textContent=heroCards[heroCur].dataset.hero;hc.style.opacity=1},300);
    }
    function heroStart(){clearInterval(heroTimer);if(!rm)heroTimer=setInterval(function(){heroGo(heroCur+1)},4500)}
    segs[0].className='heroCur';heroStart();
    fr.addEventListener('click',function(){heroGo(heroCur+1);heroStart()});
  }
  /* ===== Count-up for the years number ===== */
  var yr=document.getElementById('yr'),red=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(yr&&!red&&'IntersectionObserver' in window){var co=new IntersectionObserver(function(es){if(es[0].isIntersecting){var n=0,t=setInterval(function(){n++;yr.textContent=n;if(n>=13)clearInterval(t)},70);co.disconnect()}},{threshold:.6});yr.textContent='0';co.observe(yr)}
  /* ===== Gallery lightbox (uses every .gc card automatically) ===== */
  var cards=[].slice.call(document.querySelectorAll('.gc')),lbx=document.getElementById('lbx'),li=document.getElementById('li'),lc=document.getElementById('lc'),cur=0,lastF=null;
  function show(i){cur=(i+cards.length)%cards.length;var im=cards[cur].querySelector('img');li.src=im.src;li.alt=im.alt;lc.textContent=im.alt}
  function open(i){lastF=document.activeElement;show(i);lbx.classList.add('on');document.getElementById('lx').focus()}
  function close(){lbx.classList.remove('on');if(lastF)lastF.focus()}
  cards.forEach(function(c,i){c.addEventListener('click',function(){open(i)})});
  document.getElementById('lx').addEventListener('click',close);document.getElementById('lp').addEventListener('click',function(){show(cur-1)});document.getElementById('ln').addEventListener('click',function(){show(cur+1)});
  lbx.addEventListener('click',function(e){if(e.target===lbx)close()});
  document.addEventListener('keydown',function(e){if(!lbx.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
  /* ===== Duct size finder (rough guide: ~4 m/s air speed, 10% wastage) ===== */
  var tn=document.getElementById('tn'),l=document.getElementById('l'),t=document.getElementById('t'),wa=document.getElementById('wa');
  function calc(){var tons=+tn.value,L=+l.value,T=+t.dataset.val,cfm=Math.round(tons*400),A=tons*400*0.000471947/4*1e6,hh=Math.sqrt(A/1.5),ww=1.5*hh;
    var W=Math.max(200,Math.ceil(ww/50)*50),H=Math.max(200,Math.ceil(hh/50)*50),area=2*(W+H)/1000*L*1.1,wt=area*T*7.85;
    document.getElementById('tv').textContent=tons;document.getElementById('lv').textContent=L;document.getElementById('cf').textContent=cfm;document.getElementById('sz').textContent=W+'\u00D7'+H;document.getElementById('ar').textContent=area.toFixed(1);document.getElementById('wt').textContent=Math.round(wt);
    wa.href='https://wa.me/'+NUM+'?text='+encodeURIComponent('Hi Aerzon, I need ducting for about '+tons+' Ton. Rough guide: '+W+'x'+H+' mm duct, '+L+' m, '+T+' mm sheet (about '+area.toFixed(1)+' sq m of sheet).')}
  [tn,l,t].forEach(function(e){e.addEventListener('input',calc)});calc();
  /* ===== Quote form -> WhatsApp message ===== */
  var qa=document.getElementById('qa'),f=['qn','qp','qs','qc','qd'].map(function(i){return document.getElementById(i)});
  function qf(){qa.href='https://wa.me/'+NUM+'?text='+encodeURIComponent('Hi Aerzon, I am '+(f[0].value||'a customer')+(f[1].value?' ('+f[1].value+')':'')+'. I need: '+f[2].dataset.val+(f[3].value?'. Site: '+f[3].value:'')+(f[4].value?'. Details: '+f[4].value:'')+'.')}
  f.forEach(function(e){e.addEventListener('input',qf)});qf();
}catch(e){}})();

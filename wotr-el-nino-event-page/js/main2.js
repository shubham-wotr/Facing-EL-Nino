(function(){
  var M=[{m:'April',w:10,c:0,s:0,a:2,wp:332,cp:0,sp:0,ap:646,st:['Maharashtra','Karnataka','Chhattisgarh','Odisha']},
         {m:'May',w:49,c:6,s:224,a:1,wp:1490,cp:435,sp:6790,ap:30,st:['Jharkhand','Madhya Pradesh']},
         {m:'June',w:109,c:7,s:18,a:1,wp:3187,cp:355,sp:389,ap:750,st:['Telangana','Rajasthan']},
         {m:'July',w:148,c:8,s:34,a:0,wp:3974,cp:160,sp:1078,ap:0,st:[]},
         {m:'August',w:143,c:8,s:3,a:0,wp:3732,cp:140,sp:80,ap:0,st:['Andhra Pradesh']},
         {m:'September',w:183,c:10,s:1,a:1,wp:4414,cp:235,sp:26,ap:15,st:[]}];
  var bars=document.getElementById('stBars'); if(!bars) return;
  function navh(){var n=document.querySelector('.sitehdr');document.documentElement.style.setProperty('--navh',(n?n.offsetHeight:0)+'px')}
  navh(); window.addEventListener('resize',navh);
  var chs=document.querySelectorAll('.st-ch'), sts=document.getElementById('stStates');
  var max=0; M.forEach(function(x){max=Math.max(max,x.w+x.c+x.s+x.a)});
  M.forEach(function(x,i){
    var b=document.createElement('button'); b.className='st-bar'; b.type='button';
    b.setAttribute('aria-label',x.m+': '+(x.w+x.c+x.s+x.a)+' sessions');
    var h=function(v){return (v/max*100).toFixed(1)+'%'};
    b.innerHTML=(x.s?'<span class="s" style="height:'+h(x.s)+'"></span>':'')+(x.c?'<span class="c" style="height:'+h(x.c)+'"></span>':'')+(x.a?'<span class="a" style="height:'+h(x.a)+'"></span>':'')+'<span class="w" style="height:'+h(x.w)+'"></span><em>'+(x.lab||x.m.slice(0,3))+'</em>';
    b.addEventListener('click',function(){chs[i]&&chs[i].scrollIntoView({behavior:'smooth',block:'center'})});
    bars.appendChild(b);
    x.st.forEach(function(s){var e=document.createElement('span');e.textContent=s;e.setAttribute('data-i',i);sts.appendChild(e)});
  });
  var cumP=[],cumS=[],p=0,s=0; M.forEach(function(x){p+=x.wp+x.cp+x.sp+x.ap;s+=x.w+x.c+x.s+x.a;cumP.push(p);cumS.push(s)});
  var elP=document.getElementById('stPeople'),elS=document.getElementById('stSess'),elW=document.getElementById('stWhen');
  var shownP=cumP[0],shownS=cumS[0],cur=-1,raf=null;
  var fmt=function(v){return Math.round(v).toLocaleString('en-IN')};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function anim(tp,ts){
    if(raf) cancelAnimationFrame(raf);
    var fp=shownP,fs=shownS,t0=null,D=reduce?0:700;
    function step(t){ if(t0===null)t0=t; var k=D?Math.min(1,(t-t0)/D):1; k=1-Math.pow(1-k,3);
      shownP=fp+(tp-fp)*k; shownS=fs+(ts-fs)*k; elP.textContent=fmt(shownP); elS.textContent=fmt(shownS);
      if(k<1) raf=requestAnimationFrame(step); }
    raf=requestAnimationFrame(step);
  }
  function set(i){
    if(i===cur) return; cur=i;
    elW.textContent=M[i].m+' 2026';
    [].forEach.call(bars.children,function(b,j){b.classList.toggle('on',j===i);b.classList.toggle('done',j<i)});
    [].forEach.call(chs,function(c,j){c.classList.toggle('on',j===i)});
    [].forEach.call(sts.children,function(e){e.classList.toggle('lit',+e.getAttribute('data-i')<=i)});
    anim(cumP[i],cumS[i]);
  }
  var ticking=false;
  function pickActive(){
    ticking=false;
    var line=window.innerHeight*0.4, a=0;
    for(var j=0;j<chs.length;j++){ if(chs[j].getBoundingClientRect().top<=line) a=j; }
    var last=chs[chs.length-1].getBoundingClientRect();
    if(last.bottom<=window.innerHeight) a=chs.length-1;
    set(a);
  }
  function onScroll(){ if(!ticking){ ticking=true; requestAnimationFrame(pickActive); } }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  set(0); onScroll();
})();

(function(){
  var m=document.getElementById('fmenu'); if(!m) return;
  var links=[].slice.call(m.querySelectorAll('a')), tog=m.querySelector('.fm-toggle'), cur=m.querySelector('.fm-cur');
  var secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))});
  var hero=document.getElementById('top'), tick=false;
  function upd(){
    tick=false;
    var show=!hero||hero.getBoundingClientRect().bottom<120;
    m.classList.toggle('show',show);
    if(!show) close();
    var line=window.innerHeight*0.4, a=-1;
    secs.forEach(function(s,i){ if(s&&s.getBoundingClientRect().top<=line) a=i; });
    if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4) a=secs.length-1;
    links.forEach(function(l,i){ l.classList.toggle('on',i===a); if(i===a) l.setAttribute('aria-current','true'); else l.removeAttribute('aria-current'); });
    cur.textContent=a>=0?links[a].textContent:'On this page';
  }
  function close(){ m.classList.remove('open'); tog.setAttribute('aria-expanded','false'); }
  tog.addEventListener('click',function(){ var o=!m.classList.contains('open'); m.classList.toggle('open',o); tog.setAttribute('aria-expanded',String(o)); });
  links.forEach(function(l){ l.addEventListener('click',close); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  document.addEventListener('click',function(e){ if(!m.contains(e.target)) close(); });
  window.addEventListener('scroll',function(){ if(!tick){ tick=true; requestAnimationFrame(upd); } },{passive:true});
  window.addEventListener('resize',upd);
  upd();
})();
/* banner numbers count-up (17 Dec) */
  (function(){
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var els=document.querySelectorAll('.hs-n b[data-n]'), t0=null, dur=1400;
    els.forEach(function(el){ el.style.minWidth=el.offsetWidth+'px'; });
    function step(t){ if(t0===null) t0=t; var p=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-p,3);
      els.forEach(function(el){ el.textContent=Math.round(+el.dataset.n*e).toLocaleString('en-US'); });
      if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  })();

/* Stories: one pane with arrows (17 Dec) */
(function(){
  var box=document.querySelector('#stories .blogs-wrap');if(!box)return;
  var tr=box.querySelector('.blogs'),bs=box.querySelectorAll('.bs-btn');
  function step(){var c=tr.querySelector('.blog');return c?c.getBoundingClientRect().width+24:tr.clientWidth;}
  function upd(){var max=tr.scrollWidth-tr.clientWidth-2;bs[0].disabled=tr.scrollLeft<=2;bs[1].disabled=tr.scrollLeft>=max;}
  bs.forEach(function(b){b.addEventListener('click',function(){tr.scrollBy({left:step()*(+b.dataset.dir),behavior:'smooth'});});});
  tr.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();tr.scrollBy({left:step()*(e.key==='ArrowRight'?1:-1),behavior:'smooth'});}});
  tr.addEventListener('scroll',function(){window.requestAnimationFrame(upd);},{passive:true});
  window.addEventListener('resize',upd);upd();
})();

/* Instagram and LinkedIn thumbnail rows (17 Dec; LinkedIn added 18 Dec) */
document.querySelectorAll('.ig-wrap').forEach(function(box){
  var tr=box.querySelector('.ig-row'),bs=box.querySelectorAll('.ig-btn');
  function step(){var c=tr.querySelector('.ig');return c?c.getBoundingClientRect().width+12:tr.clientWidth;}
  function upd(){var max=tr.scrollWidth-tr.clientWidth-2;bs[0].disabled=tr.scrollLeft<=2;bs[1].disabled=tr.scrollLeft>=max;}
  bs.forEach(function(b){b.addEventListener('click',function(){tr.scrollBy({left:step()*(+b.dataset.dir),behavior:'smooth'});});});
  tr.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();tr.scrollBy({left:step()*(e.key==='ArrowRight'?1:-1),behavior:'smooth'});}});
  tr.addEventListener('scroll',function(){window.requestAnimationFrame(upd);},{passive:true});
  window.addEventListener('resize',upd);upd();
});

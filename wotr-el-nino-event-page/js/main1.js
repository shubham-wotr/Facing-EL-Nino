(function(){
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {threshold:0.1});
    Array.prototype.forEach.call(els, function(e){ io.observe(e); });
  } else {
    Array.prototype.forEach.call(els, function(e){ e.classList.add('in'); });
  }


  var MH = {
    months:['June','July','August','September'],
    d:{"Ahilyanagar":[-56,31,-79,-76],"Beed":[-39,-18,-86,-62],"Bhandara":[-58,40,-34,-1],"Buldhana":[-12,29,-66,-57],"Chhatrapati Sambhajinagar":[-25,66,-55,-76],"Dharashiv":[-43,-12,-77,-68],"Dhule":[-63,64,-21,-57],"Gadchiroli":[-70,8,-25,18],"Gondia":[-69,31,-18,-3],"Jalna":[-46,-5,-75,-71],"Jalgaon":[-31,44,-31,-48],"Nagpur":[-38,-5,-63,-28],"Nanded":[-33,13,-58,-56],"Nandurbar":[-82,-19,-26,-44],"Nashik":[-53,123,-23,-64],"Palghar":[-66,104,-39,-48],"Pune":[-55,50,-58,-72],"Raigad":[-55,50,-22,-62],"Sangli":[-53,11,-43,-47],"Satara":[-76,4,-56,-84],"Solapur":[-38,-21,-74,-74],"Thane":[-73,54,-34,-57],"Wardha":[-24,-5,-68,-52],"Washim":[-31,23,-73,-69],"Yavatmal":[-34,27,-73,-63]},
    season:{"Solapur":[-54,212],"Beed":[-52,286],"Dharashiv":[-51,297],"Satara":[-48,361],"Ahilyanagar":[-48,286],"Jalna":[-47,327],"Palghar":[11,2860],"Nashik":[10,null],"Raigad":[-5,3194],"Thane":[-10,2317]},
    notes:["Every intervention district started the season with less rain than usual.","July was the good month: 18 of 25 districts got more rain than usual, Nashik more than double.","The rain stopped: all 25 districts were below average, Beed by 86%.","The shortfall continued: 24 of 25 districts were below average. Only Gadchiroli got more than usual."]
  };
  function sgn(v){ return (v>0?'+':v<0?'\u2212':'')+Math.abs(v)+'%'; }
  function tint(v){
    var a=Math.min(Math.abs(v),100)/100;
    if(v>=0) return 'rgba(28,117,188,'+(0.15+0.75*a).toFixed(2)+')';
    return 'rgba(181,101,29,'+(0.15+0.8*a).toFixed(2)+')';
  }
  function setupMH(body){
    if(!body || body.getAttribute('data-ready')) return; body.setAttribute('data-ready','1');
    var tabs=body.querySelectorAll('.ptabs button'), panels=body.querySelectorAll('.ptab');
    function show(t){
      var pt=body.querySelector('.ptabs'); if(pane.scrollTop>pt.offsetTop) pane.scrollTop=pt.offsetTop-8;
      Array.prototype.forEach.call(tabs,function(b){ b.setAttribute('aria-selected', String(b.getAttribute('data-tab')===t)); });
      Array.prototype.forEach.call(panels,function(p){ p.hidden = p.getAttribute('data-tab')!==t; });
    }
    Array.prototype.forEach.call(tabs,function(b){ b.addEventListener('click',function(){ show(b.getAttribute('data-tab')); }); });
    var names=Object.keys(MH.d).sort();
    // month by month
    var strip=body.querySelector('.mstrip'), grid=body.querySelector('.mgrid'), note=body.querySelector('.mnote');
    MH.months.forEach(function(m,i){
      var below=names.filter(function(n){return MH.d[n][i]<0;}).length;
      var btn=document.createElement('button'); btn.type='button';
      if(below<names.length/2) btn.className='wet';
      btn.innerHTML='<b>'+m+'</b><span>'+(below<names.length/2? (names.length-below)+' of 25 above average' : below+' of 25 below average')+'</span>';
      btn.addEventListener('click',function(){ month(i); });
      strip.appendChild(btn);
    });
    function month(i){
      Array.prototype.forEach.call(strip.children,function(b,k){ b.setAttribute('aria-pressed', String(k===i)); });
      note.textContent=MH.notes[i];
      var sorted=names.slice().sort(function(a,b){return MH.d[a][i]-MH.d[b][i];});
      grid.innerHTML=sorted.map(function(n){ var v=MH.d[n][i]; var dark=Math.abs(v)>55;
        return '<div style="background:'+tint(v)+';color:'+(dark?'#fff':'var(--ink)')+'"><b>'+sgn(v)+'</b>'+n.replace('Chhatrapati ','Chh. ')+'</div>'; }).join('');
    }
    month(1);
    // your district
    var sel=body.querySelector('.dpick select'), card=body.querySelector('.dcard');
    sel.innerHTML=names.map(function(n){return '<option>'+n+'</option>';}).join('');
    sel.value='Solapur';
    function district(n){
      var v=MH.d[n], max=125;
      var bars=v.map(function(x){ var h=Math.min(Math.abs(x),max)/max*50;
        return '<div class="mb"><i class="'+(x<0?'d':'w')+'" style="height:'+h+'%"></i><em style="'+(x<0?'top:calc(50% + '+h+'% + 4px)':'bottom:calc(50% + '+h+'% + 4px)')+'">'+sgn(x)+'</em></div>'; }).join('');
      var wet=v.map(function(x,i){return x>0?MH.months[i]:null;}).filter(Boolean);
      var line = wet.length===0 ? 'Every month was below average in '+n+'.' : (wet.length===1 ? wet[0]+' was the only month above average in '+n+'.' : wet.join(' and ')+' were above average in '+n+'; the other months fell short.');
      var s=MH.season[n], extra='';
      if(s){ if(s[0]!==null) extra+=' Over the whole season, '+n+' got '+(s[0]<0? Math.abs(s[0])+'% less':s[0]+'% more')+' rain than its 1991\u20132025 average'+(s[1]? ' ('+s[1].toLocaleString('en-IN')+' mm)':'')+'.'; else if(s[1]) extra+=' Its season total was '+s[1].toLocaleString('en-IN')+' mm.'; }
      card.innerHTML='<div class="mbars"><div class="zero"></div>'+bars+'</div><div class="mlab">'+MH.months.map(function(m){return '<span>'+m+'</span>';}).join('')+'</div><p>'+line+extra+'</p>';
    }
    sel.addEventListener('change',function(){ district(sel.value); });
    district('Solapur');
  }
  var ST = {"madhya-pradesh": {"d": {"Damoh": {"mm": 1058.4, "ref": 1005.0, "dep": 5.3, "cat": "Normal", "rainy": 62, "dry": 60, "spell": 19, "heavy": 0, "m": null}, "Dindori": {"mm": 1158.8, "ref": 1108.8, "dep": 4.5, "cat": "Normal", "rainy": 70, "dry": 52, "spell": 12, "heavy": 2, "m": null}, "Mandla": {"mm": 1200.8, "ref": 1170.9, "dep": 2.6, "cat": "Normal", "rainy": 76, "dry": 46, "spell": 12, "heavy": 3, "m": null}, "Singrauli": {"mm": 1047.8, "ref": 911.0, "dep": 15.0, "cat": "Normal", "rainy": 67, "dry": 55, "spell": 16, "heavy": 0, "m": null}}, "def": "Mandla"}, "rajasthan": {"d": {"Baran": {"mm": 822.9, "ref": 898.6, "dep": -8.4, "cat": "Normal", "rainy": 57, "dry": 65, "spell": 10, "heavy": 0, "m": null}, "Karauli": {"mm": 609.6, "ref": 610.2, "dep": -0.1, "cat": "Normal", "rainy": 45, "dry": 77, "spell": 14, "heavy": 0, "m": null}, "Sawai Madhopur": {"mm": 621.9, "ref": 704.6, "dep": -11.7, "cat": "Normal", "rainy": 48, "dry": 74, "spell": 15, "heavy": 1, "m": null}, "Udaipur": {"mm": 475.5, "ref": 672.2, "dep": -29.3, "cat": "Deficient", "rainy": 32, "dry": 90, "spell": 17, "heavy": 1, "m": null}}, "def": "Udaipur"}, "chhattisgarh": {"d": {"Dakshin Bastar Dantewada": {"mm": 1301.3, "ref": 1322.5, "dep": -1.6, "cat": "Normal", "rainy": 70, "dry": 52, "spell": 6, "heavy": 2, "m": null}, "Kabeerdham": {"mm": 822.5, "ref": 985.5, "dep": -16.5, "cat": "Normal", "rainy": 64, "dry": 58, "spell": 12, "heavy": 1, "m": null}, "Korba": {"mm": 955.7, "ref": 1161.6, "dep": -17.7, "cat": "Normal", "rainy": 75, "dry": 47, "spell": 7, "heavy": 1, "m": null}, "Korea": {"mm": 1116.8, "ref": 1076.4, "dep": 3.8, "cat": "Normal", "rainy": 74, "dry": 48, "spell": 9, "heavy": 0, "m": null}, "Surajpur": {"mm": 1231.0, "ref": 1090.2, "dep": 12.9, "cat": "Normal", "rainy": 68, "dry": 54, "spell": 9, "heavy": 2, "m": null}}, "def": "Korba"}, "telangana": {"d": {"Bhadradri Kothagudem": {"mm": 781.6, "ref": 1036.4, "dep": -24.6, "cat": "Deficient", "rainy": 56, "dry": 66, "spell": 8, "heavy": 0, "m": null}, "Narayanpet": {"mm": 348.3, "ref": 561.4, "dep": -38.0, "cat": "Deficient", "rainy": 34, "dry": 88, "spell": 19, "heavy": 0, "m": null}, "Ranga Reddy": {"mm": 373.9, "ref": 575.8, "dep": -35.1, "cat": "Deficient", "rainy": 44, "dry": 78, "spell": 8, "heavy": 0, "m": null}, "Sangareddy": {"mm": 526.5, "ref": 697.6, "dep": -24.5, "cat": "Deficient", "rainy": 50, "dry": 72, "spell": 13, "heavy": 0, "m": null}, "Siddipet": {"mm": 633.9, "ref": 679.6, "dep": -6.7, "cat": "Normal", "rainy": 46, "dry": 76, "spell": 11, "heavy": 1, "m": null}}, "def": "Narayanpet"}, "jharkhand": {"d": {"Gumla": {"mm": 942.6, "ref": 1013.0, "dep": -6.9, "cat": "Normal", "rainy": 72, "dry": 50, "spell": 14, "heavy": 0, "m": null}, "Khunti": {"mm": 1351.0, "ref": 1060.9, "dep": 27.4, "cat": "Excess", "rainy": 61, "dry": 61, "spell": 6, "heavy": 2, "m": null}, "Latehar": {"mm": 943.2, "ref": 945.8, "dep": -0.3, "cat": "Normal", "rainy": 62, "dry": 60, "spell": 13, "heavy": 1, "m": null}, "West Singhbhum": {"mm": 1389.8, "ref": 1028.5, "dep": 35.1, "cat": "Excess", "rainy": 80, "dry": 42, "spell": 4, "heavy": 2, "m": null}}, "def": "Gumla"}, "odisha": {"d": {"Gajapati": {"mm": 811.4, "ref": 846.9, "dep": -4.2, "cat": "Normal", "rainy": 60, "dry": 62, "spell": 7, "heavy": 2, "m": null}, "Ganjam": {"mm": 1061.0, "ref": 884.8, "dep": 19.9, "cat": "Excess", "rainy": 70, "dry": 52, "spell": 6, "heavy": 1, "m": null}, "Rayagada": {"mm": 1008.3, "ref": 1004.3, "dep": 0.4, "cat": "Normal", "rainy": 72, "dry": 50, "spell": 4, "heavy": 1, "m": null}}, "def": "Gajapati"}, "karnataka": {"d": {"Bidar": {"mm": 518.8, "ref": 679.5, "dep": -23.6, "cat": "Deficient", "rainy": 47, "dry": 75, "spell": 12, "heavy": 0, "m": null}, "Chikkaballapura": {"mm": 157.3, "ref": 366.6, "dep": -57.1, "cat": "Deficient", "rainy": 15, "dry": 107, "spell": 42, "heavy": 0, "m": [-8, -92, -83, -45]}, "Kalaburagi": {"mm": 307.7, "ref": 560.2, "dep": -45.1, "cat": "Deficient", "rainy": 34, "dry": 88, "spell": 19, "heavy": 0, "m": [-33, -27, -51, -62]}, "Vijayapura": {"mm": 232.2, "ref": 398.0, "dep": -41.6, "cat": "Deficient", "rainy": 28, "dry": 94, "spell": 15, "heavy": 0, "m": [-19, -22, -52, -60]}}, "def": "Chikkaballapura"}};
  function wireTabs(body){
    var tabs=body.querySelectorAll('.ptabs button'), panels=body.querySelectorAll('.ptab');
    function show(t){
      var pt=body.querySelector('.ptabs'); if(pane.scrollTop>pt.offsetTop) pane.scrollTop=pt.offsetTop-8;
      Array.prototype.forEach.call(tabs,function(b){ b.setAttribute('aria-selected', String(b.getAttribute('data-tab')===t)); });
      Array.prototype.forEach.call(panels,function(p){ p.hidden = p.getAttribute('data-tab')!==t; });
    }
    Array.prototype.forEach.call(tabs,function(b){ b.addEventListener('click',function(){ show(b.getAttribute('data-tab')); }); });
  }
  function mbarsHTML(v){
    var max=125;
    return '<div class="mbars"><div class="zero"></div>'+v.map(function(x){ var h=Math.min(Math.abs(x),max)/max*50;
      return '<div class="mb"><i class="'+(x<0?'d':'w')+'" style="height:'+h+'%"></i><em style="'+(x<0?'top:calc(50% + '+h+'% + 4px)':'bottom:calc(50% + '+h+'% + 4px)')+'">'+sgn(x)+'</em></div>'; }).join('')+'</div><div class="mlab"><span>June</span><span>July</span><span>August</span><span>September</span></div>';
  }
  function setupState(body,S){
    if(!body || body.getAttribute('data-ready')) return; body.setAttribute('data-ready','1');
    wireTabs(body);
    var sel=body.querySelector('.dpick select'), card=body.querySelector('.dcard'), names=Object.keys(S.d).sort();
    sel.innerHTML=names.map(function(n){return '<option>'+n+'</option>';}).join('');
    function fmt(x){ return Math.round(x).toLocaleString('en-IN'); }
    function district(n){
      var v=S.d[n], dep=Math.round(v.dep);
      var h='<div class="dhead"><b class="'+(v.dep<0?'neg':'pos')+'">'+sgn(dep)+'</b><span>'+v.cat+' · Rainfall during June–September 2026 was '+fmt(v.mm)+' mm, compared with the 1991–2025 average of '+fmt(v.ref)+' mm.</span></div>';
      h+='<div class="days"><div class="dayrow"><span>Rainy days</span><div class="dd"><i style="width:'+(v.rainy/122*100).toFixed(1)+'%"></i></div><b>'+v.rainy+' rainy · '+v.dry+' dry</b></div></div>';
      if(v.m) h+=mbarsHTML(v.m);
      var NW=['No','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'];
      var hv=(v.heavy<=10?NW[v.heavy]:String(v.heavy))+(v.heavy==1?' day':' days')+' recorded heavy rainfall (≥64.5 mm).';
      if(!v.heavy) hv='No day recorded heavy rainfall (≥64.5 mm).';
      h+='<p>The longest dry spell lasted '+v.spell+' consecutive days. '+hv+'</p>';
      card.innerHTML=h;
    }
    sel.value=S.def; sel.addEventListener('change',function(){ district(sel.value); }); district(S.def);
  }
  var pane = document.getElementById('statePane');
  var mapSvg=document.querySelector('.map-box svg'), mapBack=document.querySelector('.map-back'), lgIv=document.querySelector('.lg-iv');
  var BB={"madhya-pradesh": [122.0, 227.2, 301.4, 356.1], "maharashtra": [93.3, 334.9, 262.1, 477.7], "chhattisgarh": [249.3, 288.8, 333.9, 429.2], "odisha": [272.4, 323.2, 397.1, 428.6], "andhra-pradesh": [177.4, 399.7, 341.4, 544.2], "karnataka": [122.6, 414.7, 214.8, 567.1], "telangana": [187.3, 382.0, 270.6, 472.6], "rajasthan": [28.4, 153.2, 208.4, 312.0], "jharkhand": [312.0, 261.4, 406.9, 335.9]}, FULL=[0,0,600,677], curVB=FULL.slice(), anim=null;
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setVB(v){ curVB=v; mapSvg.setAttribute('viewBox', v.map(function(n){return n.toFixed(1);}).join(' ')); }
  function zoomTo(t){
    if(anim) cancelAnimationFrame(anim);
    if(still){ setVB(t); return; }
    var from=curVB.slice(), t0=null;
    function step(ts){ if(t0===null) t0=ts; var k=Math.min(1,(ts-t0)/600), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      setVB(from.map(function(f,i){return f+(t[i]-f)*e;})); if(k<1) anim=requestAnimationFrame(step); }
    anim=requestAnimationFrame(step);
  }
  function zoomState(id){
    var b=BB[id]; if(!b) return;
    var w=b[2]-b[0], h=b[3]-b[1], pad=Math.max(w,h)*.08;
    zoomTo([b[0]-pad,b[1]-pad,w+2*pad,h+2*pad]);
    Array.prototype.forEach.call(mapSvg.querySelectorAll('.dist path'), function(p){ p.classList.toggle('show', p.getAttribute('data-st')===id); });
    mapBack.hidden=false; lgIv.hidden=!mapSvg.querySelector('.dist path.iv[data-st="'+id+'"]');
  }
  function zoomOut(){
    zoomTo(FULL);
    Array.prototype.forEach.call(mapSvg.querySelectorAll('.dist path.show'), function(p){ p.classList.remove('show'); });
    mapBack.hidden=true; lgIv.hidden=true;
  }
  mapBack.addEventListener('click', zoomOut);
  function pick(id, zoom){
    if(zoom) zoomState(id);
    Array.prototype.forEach.call(pane.querySelectorAll('.pane-body'), function(b){ b.hidden = b.getAttribute('data-st') !== id; });
    pane.classList.remove('wait');
    var bd=pane.querySelector('.pane-body[data-st="'+id+'"]'); if(ST[id]) setupState(bd,ST[id]);
    pane.scrollTop = 0;
    Array.prototype.forEach.call(document.querySelectorAll('.map-box path.w'), function(p){ p.classList.toggle('on', p.getAttribute('data-st') === id); });
    Array.prototype.forEach.call(document.querySelectorAll('.st-chips button'), function(b){ b.setAttribute('aria-pressed', String(b.getAttribute('data-st') === id)); });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.map-box path.w, .st-chips button'), function(el){
    el.addEventListener('click', function(){ pick(el.getAttribute('data-st'), true); });
    el.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); pick(el.getAttribute('data-st'), true); } });
  });
  setupMH(pane.querySelector('.pane-body[data-st="maharashtra"]'));
  pick('maharashtra');
})();

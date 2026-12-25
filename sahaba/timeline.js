/* The Sahaba Timeline: the drawing, the list of people, the card for each person, and the story reader.
   The people are in people.js, the pictures in art.js, and each story in stories/<id>.json (loaded when it is opened). */
(function(){
  var D=window.SAHABA, GROUPS=D.GROUPS, EVENTS=D.EVENTS, PEOPLE=D.PEOPLE, ISLAM=D.ISLAM, FATHERS=D.FATHERS, NEAR=D.NEAR, TEACH=D.TEACH;
  var icon=window.Seerah.icon, toast=window.Seerah.toast;
  function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  var TOP=30, PX=6, VMIN=-75, VMAX=310, STEP=40, EDGE=10, PW=36;
  var H=TOP+(VMAX-VMIN)*PX+130; /* room below the last year for the names */
  var NS='http://www.w3.org/2000/svg';
  function islamLine(p){
    if(p.prophet){return 'First revelation: about '+label(-12)+' · at about the age of 40'}
    var s=ISLAM[p.id];
    return 'Became Muslim: about '+label(s.y)+' · '+s.n;
  }
  function fatherLine(p){
    var f=FATHERS[p.id];
    if(!f){return ''}
    if(!f.n){return 'Father: '+f.note}
    return (p.fem?'Daughter of ':'Son of ')+f.n+' <span class="ar" lang="ar" dir="rtl">'+f.ar+'</span>'+(f.note?' · '+f.note:'');
  }

  var EXTRA=0, chartReady=false; /* the drawing is made the first time it is on screen */
  var W=EDGE*2+STEP*(PEOPLE.length-1)+EXTRA;
  PEOPLE.forEach(function(p,i){p.i=i;p.x=p.prophet?PW-EDGE:EDGE+STEP*(i-1+0.5)});
  var Y=function(v){return TOP+(v-VMIN)*PX};
  var label=function(v){return v<0?(-v)+' BH':(v===0?'Hijra':v+' AH')};
  var svg=document.getElementById('svg');
  var psvg=document.getElementById('psvg');
  var rsvg=document.getElementById('rsvg');
  var scroller=document.getElementById('scroller');
  var slider=document.getElementById('slider');
  var sheet=document.getElementById('sheet');
  var sheetBody=document.getElementById('sheetBody');
  var state={m:0,sel:null};
  var wide=window.matchMedia('(min-width:1000px)');

  function el(name,attrs,parent){
    var n=document.createElementNS(NS,name);
    for(var k in attrs){n.setAttribute(k,attrs[k])}
    if(parent){parent.appendChild(n)}
    return n;
  }
  function wobAt(i,k){return Math.sin(k*1.1+i*2.1)*1.1}
  function nSeg(a,b){return Math.max(2,Math.ceil((b-a)/34))}
  function pathFor(p,a,b){
    var n=nSeg(a,b), d='';
    for(var k=0;k<=n;k++){
      var y=a+(b-a)*k/n;
      d+=(k?'L':'M')+(p.x+wobAt(p.i,k)).toFixed(1)+' '+y.toFixed(1);
    }
    return d;
  }
  /* a gold thread wound loosely around the Prophet's green line: the back turns are drawn behind the line, the front turns in front */
  function helix(p,a,b,front){
    var half=60, d='', s=0;
    for(var y=a+half/2;y<b-half/2;y+=half,s++){
      if((s%2===0)!==front){continue}
      for(var k=0;k<=16;k++){
        var th=Math.PI*((s%2===0)?k/16:1+k/16), yy=Math.min(b,y+half*k/16);
        d+=(k?'L':'M')+(p.x+wobAt(p.i,Math.round((yy-a)/34))+9*Math.cos(th)).toFixed(1)+' '+yy.toFixed(1);
      }
    }
    return d;
  }
  /* soft fade where a start or end is only an estimate */
  function fade(g,p,w,x,base,dir){
    for(var k=0;k<6;k++){
      el('path',{class:'ln c-'+p.g,'data-id':p.id,'stroke-width':w,'stroke-linecap':'butt',opacity:(0.7-k*0.12).toFixed(2),d:'M'+x.toFixed(1)+' '+(base+dir*k*4)+'L'+x.toFixed(1)+' '+(base+dir*(k+1)*4)},g);
    }
  }

  /* one drawing layer per svg: the Prophet's fixed column, and the scrolling Companions */
  function makeLayer(s,w,uid){
    s.setAttribute('width',w); s.setAttribute('height',H); s.setAttribute('viewBox','0 0 '+w+' '+H);
    var defs=el('defs',{},s);
    var rPast=el('rect',{x:0,y:0,width:w,height:0},el('clipPath',{id:'cpPast'+uid},defs));
    var rFut=el('rect',{x:0,y:0,width:w,height:H},el('clipPath',{id:'cpFut'+uid},defs));
    var gRuler=el('g',{},s);
    for(var t=-70;t<=VMAX;t+=10){el('line',{class:'tick',x1:0,x2:w,y1:Y(t),y2:Y(t)},gRuler)}
    EVENTS.forEach(function(e){el('line',{class:'evline',x1:0,x2:w,y1:Y(e.v),y2:Y(e.v)},gRuler)});
    var gFut=el('g',{'clip-path':'url(#cpFut'+uid+')',opacity:'0.4'},s);
    var gPast=el('g',{'clip-path':'url(#cpPast'+uid+')'},s);
    var gNames=el('g',{},s);
    var gMarker=el('g',{},s);
    el('line',{class:'mline',x1:0,x2:w,y1:0,y2:0},gMarker);
    var gDots=el('g',{},s);
    var gHit=el('g',{},s);
    return {svg:s,rPast:rPast,rFut:rFut,gFut:gFut,gPast:gPast,gNames:gNames,gMarker:gMarker,gDots:gDots,gHit:gHit};
  }
  var LP=makeLayer(psvg,PW,'P');
  var LM=makeLayer(svg,W,'M');
  var LAYERS=[LP,LM];

  /* year ruler, fixed at the far left */
  rsvg.setAttribute('width',58); rsvg.setAttribute('height',H); rsvg.setAttribute('viewBox','0 0 58 '+H);
  for(var t=-70;t<=VMAX;t+=10){
    var tx=el('text',{class:'rlabel',x:50,y:Y(t)+3},rsvg);
    tx.textContent=label(t);
  }
  var rMarker=el('g',{},rsvg);
  el('rect',{class:'mpill',x:2,y:-11,width:50,height:22,rx:11},rMarker);
  var mText=el('text',{class:'mtext',x:27,y:3.5},rMarker);

  /* Which lines are shown: all, or only one colour, and the stories already read can be hidden.
     The shown lines are packed side by side, then drawn. Saved on this device. */
  var VIEW={g:null,hideRead:false,sort:'order'};
  try{var sv=JSON.parse(localStorage.getItem('sahabaView')||'null');if(sv){VIEW.g=GROUPS[sv.g]?sv.g:null;VIEW.hideRead=sv.hideRead===true;VIEW.sort=sv.sort==='az'?'az':'order'}}catch(e){}
  function readSet(){try{return JSON.parse(localStorage.getItem('sahabaRead')||'{}')||{}}catch(e){return {}}}
  var PBY={};PEOPLE.forEach(function(q){PBY[q.id]=q});
  function teachHtml(p){
    var from=(TEACH[p.id]||[]).filter(function(id){return PBY[id]}),
        to=PEOPLE.filter(function(q){return (TEACH[q.id]||[]).indexOf(p.id)>=0}).map(function(q){return q.id});
    if(!from.length&&!to.length){return ''}
    function list(ids){return '<div class="plinks">'+ids.map(function(id){var q=PBY[id];return '<button class="plink" type="button" data-pid="'+id+'"><span class="pdot bg-'+q.g+'"></span>'+q.en+'</button>'}).join('')+'</div>'}
    var h='<h3>Teachers and students</h3><p class="meta" style="margin:0 0 6px">Tap a name to follow the chain of learning back to the Companions.</p>';
    if(from.length){h+='<p class="plab">Learnt from</p>'+list(from)}
    if(to.length){h+='<p class="plab">Taught</p>'+list(to)}
    return h;
  }
  function layoutPeople(){
    /* Each Companion gets a column. The tabi'een go in the gaps between two Companions' lines,
       next to the Companion they were closest to, so their lives can be seen running alongside. */
    var R=readSet(), k=0, n=0, gaps=[], tab=[], byId={};
    function endOf(p){return Y(p.died)+(p.dApprox?28:10)+(p.lab||'').length*5.6+30}
    PEOPLE.forEach(function(p){
      p.hide=!p.prophet&&((VIEW.g&&p.g!==VIEW.g)||(VIEW.hideRead&&R[p.id]===1));
      if(p.prophet||p.hide){return}
      n++; byId[p.id]=p;
      if(p.g==='purple'||p.g==='indigo'){tab.push(p);return}
      p.x=EDGE+STEP*(k+0.5); k++;
    });
    /* With no Companions on show, the tabi'een simply get a column each, packed as tightly as they fit. */
    var half=k>0, base=half?EDGE+STEP:EDGE+STEP*0.5;
    tab.forEach(function(p){
      var top=Y(p.born)-30, bot=endOf(p), want=NEAR[p.id]&&byId[NEAR[p.id]]&&byId[NEAR[p.id]].x!=null?byId[NEAR[p.id]].x:null;
      function free(i){return (gaps[i]||[]).every(function(r){return bot<r[0]||top>r[1]})}
      var best=-1, bd=1e9, lim=Math.max(gaps.length,half?k-1:0)+1;
      for(var i=0;i<lim;i++){
        if(!free(i)){continue}
        var gx=base+STEP*i, d=want==null?i:Math.abs(gx-want);
        if(d<bd){bd=d;best=i}
      }
      (gaps[best]=gaps[best]||[]).push([top,bot]);
      p.x=base+STEP*best;
    });
    var maxX=EDGE;
    PEOPLE.forEach(function(p){if(!p.prophet&&!p.hide&&p.x>maxX){maxX=p.x}});
    var w=maxX+STEP*0.5+EDGE+EXTRA;
    W=Math.max(w,scroller.clientWidth);
    LM.svg.setAttribute('width',W); LM.svg.setAttribute('viewBox','0 0 '+W+' '+H);
    return n;
  }
  function drawPeople(){
    LAYERS.forEach(function(L){[L.gFut,L.gPast,L.gNames,L.gHit].forEach(function(g){while(g.firstChild){g.removeChild(g.firstChild)}})});
  PEOPLE.forEach(function(p){
    var L=p.prophet?LP:LM;
    p.L=L;
    if(p.hide){return}
    var d=pathFor(p,Y(p.born),Y(p.died));
    var w=p.prophet?12:((p.ten||p.wife)?9:4.5);
    [L.gFut,L.gPast].forEach(function(g){
      if(p.prophet){
        el('path',{class:'ln gold','data-id':p.id,'stroke-width':24,opacity:'0.2',d:d},g);
        el('path',{class:'ln gold','data-id':p.id,'stroke-width':2.8,opacity:'0.75',d:helix(p,Y(p.born),Y(p.died),false)},g);
      }
      if(p.bornAlt){
        /* Sources differ on the birth year: the line fades in slowly from the earlier year to the later one, then is solid. */
        var yE=Y(p.born), yA=Y(p.bornAlt), nf=Math.max(6,Math.round((yA-yE)/4)), xf=p.x+wobAt(p.i,0);
        for(var kf=0;kf<nf;kf++){
          el('path',{class:'ln c-'+p.g,'data-id':p.id,'stroke-width':w,style:'stroke-linecap:butt',opacity:(0.08+0.92*kf/nf).toFixed(2),d:'M'+xf.toFixed(1)+' '+(yE+(yA-yE)*kf/nf).toFixed(1)+'L'+xf.toFixed(1)+' '+(yE+(yA-yE)*(kf+1)/nf).toFixed(1)},g);
        }
        el('path',{class:'ln c-'+p.g,'data-id':p.id,'stroke-width':w,d:pathFor(p,yA,Y(p.died))},g);
      }else{
        el('path',{class:'ln c-'+p.g,'data-id':p.id,'stroke-width':w,d:d},g);
      }
      if(p.prophet){el('path',{class:'ln gold','data-id':p.id,'stroke-width':2.8,d:helix(p,Y(p.born),Y(p.died),true)},g)}
      if(!p.bornAlt){fade(g,p,w,p.x+wobAt(p.i,0),Y(p.born),-1)}
      if(p.dApprox){
        fade(g,p,w,p.x+wobAt(p.i,nSeg(Y(p.born),Y(p.died))),Y(p.died),1);
      }
    });
    /* A dot where they became Muslim: faded when the year is not sure, and none for those who were children then. */
    var im=ISLAM[p.id];
    if(im&&!im.c&&im.y>p.born&&im.y<=p.died){
      var ya=Y(p.born), yb=Y(p.died), yi=Y(im.y), nn=nSeg(ya,yb), tt=(yi-ya)/(yb-ya)*nn, k0=Math.floor(tt);
      var xi=p.x+wobAt(p.i,k0)+(wobAt(p.i,k0+1)-wobAt(p.i,k0))*(tt-k0), r=(p.ten||p.wife)?6.5:5;
      [L.gFut,L.gPast].forEach(function(gg){
        var dc=el('circle',{class:'mdot'+(im.u?' unsure':''),'data-id':p.id,cx:xi.toFixed(1),cy:yi.toFixed(1),r:r,style:'--c:var(--'+p.g+')'},gg);
        el('title',{},dc).textContent='Became Muslim: about '+label(im.y)+(im.u?' (not sure of the year)':'');
      });
    }
    var g=el('g',{class:'life',tabindex:'0',role:'button','aria-label':p.lab+', born about '+label(p.born)+', died '+label(p.died)+'. Open story.','data-id':p.id},L.gHit);
    el('path',{class:'hit',d:d},g);
    var nt=el('text',{class:'nlabel',transform:'translate('+(p.x-3.2)+' '+(Y(p.died)+(p.dApprox?28:10))+') rotate(90)'},L.gNames);
    nt.textContent=p.lab;
    /* A name that would run off the bottom of the chart uses its shorter form. */
    try{if(Y(p.died)+(p.dApprox?28:10)+nt.getComputedTextLength()>H-2&&p.en){nt.textContent=p.en}}catch(e){}
  });
  }
  var nShown=layoutPeople();

  /* legend */
  var legend=document.getElementById('legend'), keylist=document.getElementById('keylist');
  Object.keys(GROUPS).forEach(function(k){
    var li=document.createElement('li');
    if(k==='green'){li.innerHTML='<i class="bg-'+k+'" style="height:'+GROUPS[k].w+'px"></i>'+GROUPS[k].label;keylist.appendChild(li);return}
    else{li.innerHTML='<button type="button" class="lgbtn" data-g="'+k+'" aria-pressed="false" title="Show only these"><i class="bg-'+k+'" style="height:'+GROUPS[k].w+'px"></i>'+GROUPS[k].label+'</button>'}
    legend.appendChild(li);
  });
  var lm=document.createElement('li');
  lm.innerHTML='<b class="lgdot"></b>Became Muslim (no dot if they were a child then)';
  keylist.appendChild(lm);
  var lu=document.createElement('li');
  lu.innerHTML='<b class="lgdot unsure"></b>Lighter dot: the year they became Muslim is not sure';
  keylist.appendChild(lu);
  var lk=document.createElement('li');
  lk.innerHTML='<i class="dots"></i>A fading end: we are not sure exactly when they were born or died, so ages are approximate';
  keylist.appendChild(lk);
  var lt=document.createElement('li');
  lt.innerHTML='<i style="height:9px;background:var(--ink-soft)"></i>Thicker line: the ten promised Paradise, and the wives of the Prophet ﷺ';
  keylist.appendChild(lt);

  /* Show only one colour, and hide the stories already read. */
  var showAll=document.getElementById('showall'), hideReadBtn=document.getElementById('hideread'), viewNote=document.getElementById('viewnote');
  function nRead(){var R=readSet(),n=0;PEOPLE.forEach(function(p){if(R[p.id]===1){n++}});return n}
  function viewUI(){
    var bs=legend.querySelectorAll('.lgbtn');
    for(var i=0;i<bs.length;i++){bs[i].setAttribute('aria-pressed',String(bs[i].getAttribute('data-g')===VIEW.g))}
    legend.classList.toggle('filtered',!!VIEW.g);
    var nr=nRead();
    hideReadBtn.setAttribute('aria-pressed',String(VIEW.hideRead));
    hideReadBtn.textContent=VIEW.hideRead?'Show read stories ('+nr+')':'Hide read stories'+(nr?' ('+nr+')':'');
    showAll.hidden=!VIEW.g&&!VIEW.hideRead;
    var parts=[];
    if(VIEW.g){parts.push('Showing only: '+GROUPS[VIEW.g].label)}
    if(VIEW.hideRead){parts.push(nr?'stories you have read are hidden':'you have not finished any stories yet')}
    viewNote.textContent=parts.length?parts.join(' · ')+(nShown?'':' · no one left to show'):'';viewNote.hidden=!parts.length;
  }
  function applyView(){
    try{localStorage.setItem('sahabaView',JSON.stringify(VIEW))}catch(e){}
    nShown=layoutPeople(); viewUI(); renderPeople();
    if(chartReady){drawPeople(); scroller.scrollTo({left:0})}
    if(state.sel){markSelected(state.sel)}
    setMarker(state.m,false);
  }
  legend.addEventListener('click',function(e){
    var b=e.target.closest('.lgbtn'); if(!b){return}
    var g=b.getAttribute('data-g'); VIEW.g=VIEW.g===g?null:g; applyView();
  });
  showAll.addEventListener('click',function(){VIEW.g=null;VIEW.hideRead=false;applyView()});
  hideReadBtn.addEventListener('click',function(){VIEW.hideRead=!VIEW.hideRead;applyView()});
  /* A story counts as read when its last page is reached (sent from the story reader below). */
  window.addEventListener('sahaba-read',function(){if(VIEW.hideRead){applyView()}else{viewUI();renderPeople()}});
  viewUI();

  /* event chips */
  var chips=document.getElementById('chips');
  var byYear={}, years=[];
  EVENTS.forEach(function(e){if(!byYear[e.v]){byYear[e.v]=[];years.push(e.v)}byYear[e.v].push(e.s)});
  years.forEach(function(v){
    var b=document.createElement('button');
    b.className='chip'; b.type='button'; b.setAttribute('data-v',v); b.setAttribute('aria-pressed','false');
    b.innerHTML='<span>'+byYear[v].join(' · ')+'</span>'+(v===0?'':'<small>'+label(v)+'</small>');
    b.addEventListener('click',function(){setMarker(v,true)});
    chips.appendChild(b);
  });

  function eventsAt(v){return EVENTS.filter(function(e){return e.v===v}).map(function(e){return e.n})}

  function setMarker(v,scroll){
    v=Math.max(VMIN,Math.min(VMAX,Math.round(v)));
    state.m=v; slider.value=v;
    var my=Y(v);
    LAYERS.forEach(function(L){
      L.rPast.setAttribute('height',my);
      L.rFut.setAttribute('y',my); L.rFut.setAttribute('height',H-my);
      L.gMarker.setAttribute('transform','translate(0 '+my+')');
      while(L.gDots.firstChild){L.gDots.removeChild(L.gDots.firstChild)}
    });
    rMarker.setAttribute('transform','translate(0 '+my+')');
    mText.textContent=label(v);
    var alive=0;
    PEOPLE.forEach(function(p){
      if(!p.hide&&v>=p.born&&v<=p.died){
        alive++; if(!chartReady){return}
        el('circle',{class:'dotc c-'+p.g,'data-id':p.id,cx:p.x,cy:my,r:9.5},p.L.gDots);
        var tt=el('text',{class:'dott',x:p.x,y:my+3},p.L.gDots);
        tt.textContent='~'+Math.round(v-p.born);
      }
    });
    document.getElementById('yr').textContent=v===0?'Hijra':(v<0?(-v)+' years before the Hijra':'Year '+v+' AH');
    document.getElementById('evt').textContent=eventsAt(v).join(' · ');
    document.getElementById('count').textContent=alive+' of '+(nShown+1)+' alive';
    var cs=chips.querySelectorAll('.chip');
    for(var i=0;i<cs.length;i++){cs[i].setAttribute('aria-pressed',String(Number(cs[i].getAttribute('data-v'))===v))}
    if(scroll){
      showPane('time');
      var r=svg.getBoundingClientRect();
      var abs=window.scrollY+r.top+my;
      var frac=sheet.classList.contains('open')&&!wide.matches?0.2:0.55;
      window.scrollTo(0,Math.max(0,abs-window.innerHeight*frac));
    }
  }

  function personById(id){return PEOPLE.filter(function(p){return p.id===id})[0]}
  function span(p){
    var b='about '+label(p.born), d=(p.dApprox?'about ':'')+label(p.died);
    if(p.bornAlt){return 'Born about '+label(p.born)+' or '+label(p.bornAlt)+', died '+d+' (about '+Math.round(p.died-p.born)+' or '+Math.round(p.died-p.bornAlt)+' years)'}
    return 'Born '+b+', died '+d+' (about '+Math.round(p.died-p.born)+' years)';
  }
  function markSelected(id){
    var all=document.querySelectorAll('.ln');
    for(var i=0;i<all.length;i++){all[i].classList.toggle('sel',id!==null&&all[i].getAttribute('data-id')===id)}
    var nm=document.querySelectorAll('.nm');
    for(var j=0;j<nm.length;j++){nm[j].classList.toggle('sel',id!==null&&nm[j].getAttribute('data-id')===id)}
    LAYERS.forEach(function(L){L.svg.classList.toggle('has-sel',id!==null)});
  }
  /* Mark or unmark a story as read, by hand. Finishing a story also marks it. Saved on this device. */
  function readBtn(id){
    var on=readSet()[id]===1;
    return '<button class="readtog" type="button" data-read="'+id+'" aria-pressed="'+on+'">'+(on?'✓ I have read this story · tap to unmark':'Mark this story as read')+'</button>';
  }
  sheetBody.addEventListener('click',function(e){
    var b=e.target.closest('[data-read]'); if(!b){return}
    var id=b.getAttribute('data-read'), R=readSet();
    if(R[id]===1){delete R[id]}else{R[id]=1}
    try{localStorage.setItem('sahabaRead',JSON.stringify(R))}catch(err){}
    b.outerHTML=readBtn(id);
    window.dispatchEvent(new Event('sahaba-read'));
  });
  function openSheet(p){
    state.sel=p.id;
    markSelected(p.id);
    if(!p.prophet&&p.x!=null){scroller.scrollTo({left:Math.max(0,p.x-scroller.clientWidth/2),behavior:'smooth'})}
    var tag='';
    if(p.ten){tag='<p class="meta"><strong>One of the ten promised Paradise</strong></p>'}
    if(p.wife){tag='<p class="meta"><strong>Mother of the Believers, wife of the Prophet ﷺ</strong></p>'}
    var h='<button class="close" type="button" aria-label="Close" id="closeBtn">&times;</button>';
    h+='<div class="who"><span class="swatch bg-'+p.g+'"></span><div><div class="ar" lang="ar" dir="rtl">'+p.ar+'</div><h2>'+p.en+'</h2><p class="father">'+fatherLine(p)+'</p>'+tag+'<p class="meta">'+GROUPS[p.g].label+' · '+span(p)+'</p><p class="meta">'+islamLine(p)+'</p></div></div>'+'<div class="gorow"><button class="btn" type="button" data-page="0">'+icon('book')+'Start '+p.short+"'s story</button>"+'<button class="btn quiet" type="button" data-share="/sahaba/'+p.slug+'/" data-title="'+p.en+'" aria-label="Share this story">'+icon('share')+'</button></div>';
    if(!p.prophet){h+=readBtn(p.id)}
    /* The tabi'een were born after all these events, so the list is left out for them. */
    h+=teachHtml(p);
    var evAll=EVENTS.every(function(e){return e.v<p.born});
    if(evAll){h+='<p class="meta" style="margin-top:12px">All the big events on the timeline happened before '+(p.fem?'she':'he')+' was born.</p><ul class="evlist" hidden>'}
    else{h+='<h3>Where was '+(p.fem?'she':'he')+' when it happened?</h3><ul class="evlist">'}
    var evIn=EVENTS.map(function(e,i){return e.v>=p.born&&e.v<=p.died?i:-1}).filter(function(i){return i>=0}),
        evA=evIn.length?evIn[0]-1:-1, evB=evIn.length?evIn[evIn.length-1]+1:-1;
    EVENTS.forEach(function(e,ei){
      if(evAll){return}
      if(evIn.indexOf(ei)<0&&ei!==evA&&ei!==evB){return}
      var note,on=false;
      if(e.v<p.born){note='not yet born'}
      else if(e.v>p.died){note='had passed away'}
      else{note='aged about '+Math.round(e.v-p.born)+(p.bornAlt&&e.v>p.bornAlt?' or '+Math.round(e.v-p.bornAlt):'');on=true}
      h+='<li class="'+(on?'':'off')+'"><button class="evbtn" type="button" data-v="'+e.v+'"><span class="pip'+(on?' on':'')+'"></span><span class="name">'+e.n+' <small>('+label(e.v)+')</small></span><em>'+note+'</em></button></li>';
    });
    h+='</ul>';
    h+='<h3>Scenes from the book</h3>';
    h+='<div id="sceneList"><p class="todo">Loading the scenes…</p></div>';
    h+='<h3>About these dates</h3><p class="todo">Birth: '+(p.bornNote?'sources differ: '+p.bornNote+'. The line fades in between the two possible years':'an estimate')+'. Death: '+(p.dApprox?'approximate':'fairly well recorded')+'. The year each person became Muslim is often an estimate too, and the order of the very first Muslims differs between sources.</p>';
    if(p.page){h+='<p class="meta" style="margin-top:12px">Suwar min Hayat al-Sahaba · page '+p.page+'</p>'}
    else if(p.src){h+='<p class="meta" style="margin-top:12px">'+p.src+'</p>'}
    if(!sheet.classList.contains('open')){sheetFrom=document.activeElement}
    sheetBody.innerHTML=h;
    sheet.scrollTop=0;
    loadStory(p.id).then(function(){
      var box=document.getElementById('sceneList');
      if(state.sel===p.id&&box){box.innerHTML=storyListHtml(p.id)}
    },function(){var box=document.getElementById('sceneList');if(state.sel===p.id&&box){box.innerHTML='<p class="todo">The scenes could not be loaded. Please check your connection.</p>'}});
    sheet.classList.add('open');
    document.body.classList.add('sheet-open');
    document.getElementById('closeBtn').addEventListener('click',closeSheet);
    document.getElementById('closeBtn').focus({preventScroll:true});
    var eb=sheetBody.querySelectorAll('.evbtn');
    for(var j=0;j<eb.length;j++){
      eb[j].addEventListener('click',function(){setMarker(Number(this.getAttribute('data-v')),true)});
    }
    var pl=sheetBody.querySelectorAll('.plink');
    for(var k=0;k<pl.length;k++){
      pl[k].addEventListener('click',function(){var q=PBY[this.getAttribute('data-pid')];if(q){openSheet(q)}});
    }
  }
  var sheetFrom=null;
  sheetBody.addEventListener('click',function(e){var b=e.target.closest('[data-page]');if(b&&state.sel){openStory(state.sel,Number(b.getAttribute('data-page')))}});
  function closeSheet(){
    state.sel=null;
    sheet.classList.remove('open');
    document.body.classList.remove('sheet-open');
    markSelected(null);
    if(sheetFrom&&sheetFrom.isConnected){sheetFrom.focus({preventScroll:true})}
    sheetFrom=null;
  }

  LAYERS.forEach(function(L){
    var s=L.svg;
    s.addEventListener('click',function(e){
      var life=e.target.closest&&e.target.closest('.life');
      if(life){openSheet(personById(life.getAttribute('data-id')));return}
      var pt=s.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY;
      var p=pt.matrixTransform(s.getScreenCTM().inverse());
      setMarker(VMIN+(p.y-TOP)/PX,false);
    });
    s.addEventListener('keydown',function(e){
      var life=e.target.closest&&e.target.closest('.life');
      if(life&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openSheet(personById(life.getAttribute('data-id')))}
    });
  });
  slider.addEventListener('input',function(){setMarker(Number(slider.value),true)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet.classList.contains('open')&&!document.querySelector('dialog[open]')){closeSheet()}});

  /* ===== The list of people, and which half of the page is on show =====
     On a phone there is one at a time (Names or Timeline). On a wide screen both sit side by side. */
  var NORM, plist=document.getElementById('plist'), pcount=document.getElementById('pcount'), find=document.getElementById('find');
  function paneShown(n){return wide.matches||document.body.getAttribute('data-pane')===n}
  function renderPeople(){
    var R=readSet(), q=NORM(find.value||''), words=q?q.split(' '):[];
    var ps=PEOPLE.filter(function(p){return !p.hide&&words.every(function(w){return p.key.indexOf(w)>=0})});
    if(VIEW.sort==='az'){ps.sort(function(a,b){return a.prophet?-1:b.prophet?1:NORM(a.en).localeCompare(NORM(b.en))})}
    plist.innerHTML=ps.map(function(p){
      var read=R[p.id]===1;
      return '<li><button type="button" class="person'+(p.id===state.sel?' on':'')+'" data-id="'+p.id+'"><i class="bg-'+p.g+'"></i><span><b>'+p.en+'</b><small>'+(p.prophet?'The Seerah, told through the Companions':(p.ten?'Promised Paradise · ':p.wife?'Mother of the Believers · ':'')+'died '+(p.dApprox?'about ':'')+label(p.died))+(read?' · <em>'+icon('check')+'read</em>':'')+'</small></span><span class="ar" lang="ar" dir="rtl">'+p.ar+'</span></button></li>';
    }).join('');
    pcount.textContent=ps.length?ps.length+(ps.length===1?' person':' people'):'No one with that name yet';
    var bs=document.querySelectorAll('[data-sort]');
    for(var i=0;i<bs.length;i++){bs[i].setAttribute('aria-pressed',String(bs[i].getAttribute('data-sort')===VIEW.sort))}
  }
  plist.addEventListener('click',function(e){var b=e.target.closest('[data-id]');if(b){openSheet(personById(b.getAttribute('data-id')))}});
  document.getElementById('sorts').addEventListener('click',function(e){var b=e.target.closest('[data-sort]');if(b){VIEW.sort=b.getAttribute('data-sort');save('sahabaView',VIEW);renderPeople()}});
  function fitChart(){
    EXTRA=Math.max(0,scroller.clientWidth-STEP-EDGE);
    nShown=layoutPeople(); chartReady=true; drawPeople(); setMarker(state.m,false);
    if(state.sel){markSelected(state.sel)}
  }
  function showPane(n){
    if(paneShown(n)&&(n!=='time'||chartReady)){return}
    document.body.setAttribute('data-pane',n);
    try{localStorage.setItem('sahabaPane',n)}catch(e){}
    var bs=document.querySelectorAll('[data-pane-pick]');
    for(var i=0;i<bs.length;i++){bs[i].setAttribute('aria-pressed',String(bs[i].getAttribute('data-pane-pick')===n))}
    if(paneShown('time')&&!chartReady){fitChart()}
    if(paneShown('people')){renderPeople()}
  }
  document.getElementById('panes').addEventListener('click',function(e){var b=e.target.closest('[data-pane-pick]');if(b){showPane(b.getAttribute('data-pane-pick'))}});
  var fitTimer, fitW=0;
  window.addEventListener('resize',function(){clearTimeout(fitTimer);fitTimer=setTimeout(function(){
    if(!paneShown('time')||scroller.clientWidth===fitW){return}
    fitW=scroller.clientWidth; fitChart();
  },150)});

  /* ===== Find a Companion by name ===== */
  (function(){
    var inp=document.getElementById('find'),list=document.getElementById('findList'),allBtn=document.getElementById('findAll'),hits=[],cur=-1,lim=30;
    NORM=norm;function norm(t){return t.toLowerCase().replace(/[\u2018\u2019'`\u02bf\u02be]/g,'').replace(/\b(al|ad|ar|as|an|at|az|ash|adh|ath)-/g,'').replace(/[^a-z\u0600-\u06ff ]+/g,' ').replace(/[\u064b-\u0652]/g,'').replace(/(\w)h\b/g,'$1').replace(/(\w)\1/g,'$1').replace(/\s+/g,' ').trim()}
    PEOPLE.forEach(function(p){p.key=norm(p.en+' '+p.lab+' '+p.ar)});
    function row(p,i){return '<li><button type="button" data-id="'+p.id+'"'+(i===cur?' class="on"':'')+'><span class="sw bg-'+p.g+'"></span>'+p.lab+'<span class="ar" lang="ar" dir="rtl">'+p.ar+'</span></button></li>'}
    /* Everyone's names, in their colour groups, A to Z within each group. */
    function showAll(){
      /* The Prophet ﷺ first. Usamah also has a green line; in the list he goes with the commanders. */
      var order=['green'].concat(Object.keys(GROUPS).filter(function(g){return g!=='green'})), h='';
      function lg(p){return p.prophet?'green':(p.g==='green'?'brown':p.g)}
      hits=[];
      order.forEach(function(g){
        var ps=PEOPLE.filter(function(p){return lg(p)===g}).sort(function(a,b){return norm(a.lab).localeCompare(norm(b.lab))});
        if(!ps.length){return}
        h+='<li class="grp" aria-hidden="true">'+GROUPS[g].label+(g==='green'?'':' ('+ps.length+')')+'</li>';
        ps.forEach(function(p){h+=row(p,hits.length);hits.push(p)});
      });
      cur=-1;lim=hits.length;
      list.innerHTML=h;list.classList.add('all');list.hidden=false;list.scrollTop=0;
      inp.setAttribute('aria-expanded','true');allBtn.setAttribute('aria-expanded','true');
    }
    function show(){
      if(paneShown('people')){hide();renderPeople();return}
      var q=norm(inp.value);
      if(!q){showAll();return}
      list.classList.remove('all');allBtn.setAttribute('aria-expanded','false');lim=30;
      var words=q.split(' ');
      hits=PEOPLE.filter(function(p){return words.every(function(w){return p.key.indexOf(w)>=0})});
      hits.sort(function(a,b){return (a.key.indexOf(words[0])===0?0:1)-(b.key.indexOf(words[0])===0?0:1)||a.lab.localeCompare(b.lab)});
      cur=hits.length?0:-1;
      var h=hits.length?'':'<li class="none">No one with that name yet</li>';
      hits.slice(0,30).forEach(function(p,i){h+=row(p,i)});
      list.innerHTML=h;list.hidden=false;inp.setAttribute('aria-expanded','true');
    }
    function hide(){list.hidden=true;inp.setAttribute('aria-expanded','false');allBtn.setAttribute('aria-expanded','false')}
    var bar=document.querySelector('.bar'),wrap=inp.parentNode,chart=document.querySelector('.chart');
    function scrollUnderBar(node){window.scrollTo({top:Math.max(0,node.getBoundingClientRect().top+window.pageYOffset-bar.offsetHeight-8),behavior:'smooth'})}
    function pick(p){inp.value='';hide();if(p.hide){VIEW.g=null;VIEW.hideRead=false;applyView()}if(paneShown('time')&&!wide.matches){scrollUnderBar(chart)}openSheet(p)}
    inp.addEventListener('input',show);
    inp.addEventListener('focus',function(){if(!paneShown('people')){scrollUnderBar(wrap);show()}});
    allBtn.addEventListener('mousedown',function(e){e.preventDefault()});
    allBtn.addEventListener('click',function(){if(!list.hidden&&list.classList.contains('all')){hide()}else{inp.value='';scrollUnderBar(wrap);showAll()}});
    inp.addEventListener('keydown',function(e){
      if(paneShown('people')){
        if(e.key==='Enter'){e.preventDefault();var f=plist.querySelector('[data-id]');if(f){f.focus()}}
        else if(e.key==='Escape'){inp.value='';renderPeople()}
        return;
      }
      if(e.key==='Enter'&&cur>=0){e.preventDefault();pick(hits[cur])}
      else if(e.key==='Escape'){inp.value='';hide()}
      else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&hits.length){e.preventDefault();var m=Math.min(hits.length,lim);cur=cur<0?(e.key==='ArrowDown'?0:m-1):(cur+(e.key==='ArrowDown'?1:-1)+m)%m;[].forEach.call(list.querySelectorAll('button'),function(b,i){b.classList.toggle('on',i===cur);if(i===cur){b.scrollIntoView({block:'nearest'})}})}
    });
    list.addEventListener('mousedown',function(e){e.preventDefault()});
    list.addEventListener('click',function(e){var b=e.target.closest('button');if(b){pick(personById(b.getAttribute('data-id')))}});
    document.addEventListener('click',function(e){if(!e.target.closest('.find')){hide()}});
  })();

  var STORY={};
  var storyEl=document.getElementById('story'), sBody=document.getElementById('sbody'), sDots=document.getElementById('sdots');
  var sPrev=document.getElementById('sprev'), sNext=document.getElementById('snext'), sTitle=document.getElementById('stitle');
  var ST={id:null,page:0,level:'kid',pages:[],quiz:{},order:[],msg:'',speak:''};
  try{var savedLv=localStorage.getItem('sahabaLevel'); if(savedLv==='kid'||savedLv==='adult'){ST.level=savedLv}}catch(e){}
  /* Stories and pictures are fetched when they are first needed, then kept. */
  var ART=null, artJob=null, jobs={};
  function loadArt(){
    return artJob=artJob||new Promise(function(ok,no){
      var s=document.createElement('script');
      s.src='/sahaba/art.js'; s.onload=function(){ART=window.SAHABA_ART;ok()}; s.onerror=function(){artJob=null;s.remove();no(new Error('art'))};
      document.head.appendChild(s);
    });
  }
  function loadStory(id){
    return jobs[id]=jobs[id]||fetch('/sahaba/stories/'+id+'.json').then(function(r){if(!r.ok){throw new Error(r.status)}return r.json()})
      .then(function(d){STORY[id]=d;return d}).catch(function(e){delete jobs[id];throw e});
  }
  var CAN_SPEAK=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);

  function speakNow(text){
    if(!CAN_SPEAK){return}
    try{
      window.speechSynthesis.cancel();
      var u=new SpeechSynthesisUtterance(text.replace(/ﷺ/g,' peace be upon him'));
      u.lang='en-GB'; u.rate=0.9;
      window.speechSynthesis.speak(u);
    }catch(e){}
  }
  function listenBtn(){return CAN_SPEAK?'<button class="listen" type="button" data-act="listen">Listen to this</button>':''}
  /* The words to read aloud: the story text, with each quote's English read where its box sits. */
  function speechOf(text,quotes){
    var qs=quotes||[], i=0;
    return String(text).replace(/\{q\}/g,function(){var q=qs[i++];return q?' “'+q.en.replace(/<[^>]*>/g,'')+'” ':' '}).replace(/\s+/g,' ').trim();
  }
  function stopSpeak(){try{if(CAN_SPEAK){window.speechSynthesis.cancel()}}catch(e){}}

  /* Each open story has its own address (#bilal-ibn-rabah), so it can be shared and the Back button closes it. */
  function openStory(id,page,fromUrl){
    return Promise.all([loadStory(id),loadArt()]).then(function(){
      var slug='#'+PBY[id].slug;
      if(location.hash!==slug){
        if(storyEl.open){history.replaceState(history.state,'',slug)}else{history.pushState({story:true},'',slug)}
      }
      ST.id=id; ST.pages=[{t:'cover'}];
      STORY[id].scenes.forEach(function(s,i){ST.pages.push({t:'scene',i:i})});
      if(STORY[id].lessons){ST.pages.push({t:'lessons'},{t:'quiz'},{t:'order'})}
      ST.page=Math.min(page||0,ST.pages.length-1); ST.quiz={}; ST.order=[]; ST.msg='';
      if(!storyEl.open){storyEl.showModal()}
      document.title=STORY[id].name+' – Sahaba Timeline';
      renderStory(true);
    },function(){
      toast('This story could not be opened. Please check your connection.');
      if(fromUrl){history.replaceState(null,'',location.pathname)}
    });
  }
  var pageTitle=document.title;
  function closeStory(){if(storyEl.open){storyEl.close()}}
  storyEl.addEventListener('close',function(){
    stopSpeak(); document.title=pageTitle;
    if(!location.hash){return}
    if(history.state&&history.state.story){history.back()}else{history.replaceState(null,'',location.pathname)}
  });
  function fromAddress(){
    var slug=location.hash.slice(1), p=slug&&PEOPLE.filter(function(q){return q.slug===slug})[0];
    if(!p){if(!slug){closeStory()}return}
    if(storyEl.open&&ST.id===p.id){return}
    var last=null; try{last=JSON.parse(localStorage.getItem('sahabaLast')||'null')}catch(e){}
    openStory(p.id,last&&last.id===p.id&&last.page+1<last.of?last.page:0,true);
  }
  window.addEventListener('popstate',fromAddress);
  function lvlButtons(){
    var b=storyEl.querySelectorAll('[data-lvl]');
    for(var i=0;i<b.length;i++){b[i].setAttribute('aria-pressed',String(b[i].getAttribute('data-lvl')===ST.level))}
    storyEl.classList.toggle('kid',ST.level==='kid');
  }
  function miniBar(d,i){
    var span=d.died-d.born, cur=d.scenes[i], dots='';
    d.scenes.forEach(function(s,k){dots+='<i class="md'+(k===i?' on':'')+'" style="left:'+Math.max(0,Math.min(100,((s.v-d.born)/span)*100)).toFixed(1)+'%"></i>'});
    return '<div class="mini" aria-label="Where this scene falls in this life"><div class="mtrack">'+dots+'</div><div class="mlab"><span>Born about '+label(d.born)+'</span><span><b>'+(d.noAge||cur.v<d.born?'':'Aged about '+Math.round(cur.v-d.born))+'</b></span><span>Died '+label(d.died)+'</span></div></div>';
  }
  function qBox(q){return '<div class="quote">'+(q.ar?'<div class="ar" lang="ar" dir="rtl">'+q.ar+'</div>':'')+'<div class="qen">“'+q.en+'”</div><small>'+q.by+'</small></div>'}
  /* A {q} in the text is where the next quote goes: the text up to it, the whole quote, then the text carries on underneath.
     Any quote the text does not place comes at the end. */
  function withQuotes(text,quotes){
    var parts=String(text).split('{q}'), qs=quotes||[], h='';
    parts.forEach(function(t,i){
      t=t.trim(); if(t){h+='<p class="stext">'+t+'</p>'}
      if(i<parts.length-1&&qs[i]){h+=qBox(qs[i])}
    });
    qs.slice(parts.length-1).forEach(function(q){h+=qBox(q)});
    return h;
  }

  function renderStory(top){
    var d=STORY[ST.id], pg=ST.pages[ST.page], h='';
    var keep=sBody.scrollTop;
    sTitle.textContent=d.name;
    lvlButtons();
    if(pg.t==='cover'){
      h+='<div class="art">'+ART[d.cover.art||'cover']()+'</div><h2 class="sh">'+d.name+'</h2><div class="ar big" lang="ar" dir="rtl">'+d.ar+' <span class="rad">'+(d.rad||'رضي الله عنه')+'</span></div>';
      h+=withQuotes(d.cover[ST.level],d.cover.quotes);
      h+='<div class="pills">'+d.cover.facts.map(function(f){return '<span class="pill">'+f+'</span>'}).join('')+'</div>';h+=d.tnote?'<p class="tnote">'+d.tnote+'</p>':'<p class="tnote">Retold from pages '+(d.pages||'497–505')+' of the book, in simple words. The quotations are translated as closely as English allows.</p>';
      ST.speak=d.name+'. '+speechOf(d.cover[ST.level],d.cover.quotes);
    }else if(pg.t==='scene'){
      var s=d.scenes[pg.i];
      h+='<div class="art">'+ART[s.art]()+'</div>';
      h+='<div class="pills"><span class="pill">'+s.when+'</span>'+(d.noAge||s.v<d.born?'':'<span class="pill">Aged about '+Math.round(s.v-d.born)+'</span>')+(s.pg?'<span class="pill">Book p. '+s.pg+'</span>':((s.ssrc||d.src)?'<span class="pill">'+(s.ssrc||d.src)+'</span>':''))+(s.from?'<span class="pill">From '+s.fname+'\'s story</span>':'')+'</div>';
      if(s.parts){
        s.parts.forEach(function(x,k){
          h+=(k?'<h3 class="ph">':'<h2 class="sh">')+x.title+(k?'</h3>':'</h2>')+(k?'<div class="pills"><span class="pill">'+x.when+'</span></div>':'');
          h+=withQuotes(x[ST.level],x.quotes);
        });
        h+='<div class="box"><b>Words to learn</b>'+s.parts.map(function(x){return '<strong>'+x.word[0]+'.</strong> '+x.word[1]}).join('<br>')+'</div>';
      }else{
      h+='<h2 class="sh">'+s.title+'</h2>';
      h+=withQuotes(s[ST.level],s.quotes);
      h+='<div class="box"><b>Word to learn</b><strong>'+s.word[0]+'.</strong> '+s.word[1]+'</div>';
      }
      h+=miniBar(d,pg.i);
      if(s.from){h+='<button class="tl" type="button" data-act="from" data-id="'+s.from+'" data-i="'+s.fi+'">Read '+PBY[s.from].short+'\'s whole story</button> '}
      h+='<button class="tl" type="button" data-act="timeline" data-v="'+s.v+'">See this year on the big timeline</button>';
      ST.speak=s.title+'. '+speechOf(s[ST.level],s.quotes);
    }else if(pg.t==='lessons'){
      h+='<h2 class="sh">What can we learn from '+d.short+'?</h2><p class="stext">Things to talk about together.</p>';
      d.lessons.forEach(function(l){h+='<div class="lesson"><h3>'+l.t+'</h3><p>'+l.d+'</p></div>'});
      ST.speak='';
    }else if(pg.t==='quiz'){
      h+='<h2 class="sh">Quiz time</h2><p class="stext">Tap the answer you think is right.</p>';
      var right=0, answered=0;
      d.quiz.forEach(function(q,qi){
        h+='<div class="q"><h3>'+q.q+'</h3>';
        q.o.forEach(function(opt,oi){
          var cls='opt', picked=ST.quiz[qi];
          if(picked!==undefined){if(oi===q.a){cls+=' right'}else if(oi===picked){cls+=' wrong'}}
          h+='<button class="'+cls+'" type="button" data-act="opt" data-q="'+qi+'" data-o="'+oi+'"'+(picked!==undefined?' disabled':'')+'>'+opt+'</button>';
        });
        if(ST.quiz[qi]!==undefined){answered++; if(ST.quiz[qi]===q.a){right++} h+='<p class="why">'+q.why+'</p>'}
        h+='</div>';
      });
      if(answered===d.quiz.length){
        h+='<div class="score">You got '+right+' out of '+d.quiz.length+'. '+(right===d.quiz.length?'Wonderful! You were listening closely.':'Well done for trying. Look back at the scenes and try again!')+'</div><button class="reset" type="button" data-act="resetquiz">Try again</button>';
      }
      ST.speak='';
    }else if(pg.t==='order'){
      h+='<h2 class="sh">Put the story in order</h2><p class="stext">Tap the scenes in the order they happened in '+d.short+'\'s life, starting with the first.</p>';
      d.orderShow.forEach(function(idx){
        var it=d.order[idx], pos=ST.order.indexOf(idx), done=pos>-1;
        h+='<button class="ocard'+(done?' done':'')+'" type="button" data-act="ord" data-i="'+idx+'"'+(done?' disabled':'')+'><span class="num">'+(done?(pos+1):'')+'</span><span>'+it.t+(done?'<small>'+it.y+'</small>':'')+'</span></button>';
      });
      if(ST.order.length===d.order.length){h+='<p class="msg">That is exactly right. You know '+d.short+'\'s story!</p>'}
      else if(ST.msg){h+='<p class="msg">'+ST.msg+'</p>'}
      h+='<button class="reset" type="button" data-act="resetorder">Start again</button>';
      ST.speak='';
    }
    var fa=!top&&sBody.contains(document.activeElement)&&document.activeElement, fk=fa&&fa.getAttribute('data-act')&&'[data-act="'+fa.getAttribute('data-act')+'"]'+(fa.getAttribute('data-q')?'[data-q="'+fa.getAttribute('data-q')+'"]':'');
    sBody.innerHTML=h;
    if(top){sBody.focus({preventScroll:true})}else if(fk){var fb=sBody.querySelector(fk+':not([disabled])')||sBody;fb.focus({preventScroll:true})}
    save('sahabaLast',{id:ST.id,slug:PBY[ST.id].slug,name:d.name,page:ST.page,of:ST.pages.length,at:Date.now()});
    sBody.scrollTop=top?0:keep;
    var dots='';
    if(ST.pages.length>18){
      // Too many pages for dots: a counter, with a short bar showing how far through the story you are.
      dots='<span class="scount" aria-live="polite">'+(ST.page+1)+' of '+ST.pages.length+'<i style="width:'+(((ST.page+1)/ST.pages.length)*100).toFixed(1)+'%"></i></span>';
    }else{
      for(var k=0;k<ST.pages.length;k++){dots+='<button type="button" data-page="'+k+'" aria-label="Page '+(k+1)+'"'+(k===ST.page?' aria-current="true"':'')+'></button>'}
    }
    sDots.innerHTML=dots;
    sPrev.disabled=ST.page===0;
    sNext.textContent=ST.page===ST.pages.length-1?'Finish':'Next';
    /* Reaching the last page counts as having read the story. */
    if(ST.page===ST.pages.length-1&&ST.id!=='prophet'){var R=readSet();if(R[ST.id]!==1){R[ST.id]=1;try{localStorage.setItem('sahabaRead',JSON.stringify(R))}catch(e){}window.dispatchEvent(new Event('sahaba-read'))}}
  }
  function goPage(n){stopSpeak();ST.page=Math.max(0,Math.min(ST.pages.length-1,n));ST.msg='';renderStory(true)}

  sPrev.addEventListener('click',function(){goPage(ST.page-1)});
  sNext.addEventListener('click',function(){if(ST.page===ST.pages.length-1){closeStory()}else{goPage(ST.page+1)}});
  document.getElementById('sclose').addEventListener('click',closeStory);
  sDots.addEventListener('click',function(e){var b=e.target.closest('[data-page]');if(b){goPage(Number(b.getAttribute('data-page')))}});
  storyEl.addEventListener('click',function(e){
    var lv=e.target.closest('[data-lvl]');
    if(lv){ST.level=lv.getAttribute('data-lvl');try{localStorage.setItem('sahabaLevel',ST.level)}catch(err){}stopSpeak();renderStory(false);return}
    var a=e.target.closest('[data-act]');
    if(!a){return}
    var act=a.getAttribute('data-act'), d=STORY[ST.id];
    if(act==='listen'){speakNow(ST.speak)}
    else if(act==='from'){stopSpeak();openStory(a.getAttribute('data-id'),Number(a.getAttribute('data-i'))+1)}
    else if(act==='timeline'){var yr=Number(a.getAttribute('data-v'));storyEl.addEventListener('close',function(){setTimeout(function(){setMarker(yr,true)},60)},{once:true});closeStory()}
    else if(act==='opt'){ST.quiz[Number(a.getAttribute('data-q'))]=Number(a.getAttribute('data-o'));renderStory(false)}
    else if(act==='resetquiz'){ST.quiz={};renderStory(true)}
    else if(act==='ord'){
      var i=Number(a.getAttribute('data-i'));
      if(i===ST.order.length){ST.order.push(i);ST.msg=''}else{ST.msg='Not yet. Think about which came first.'}
      renderStory(false);
    }
    else if(act==='resetorder'){ST.order=[];ST.msg='';renderStory(true)}
  });
  storyEl.addEventListener('keydown',function(e){
    if(e.target.closest('.story-body button')||e.ctrlKey||e.metaKey||e.altKey){return}
    if(e.key==='ArrowRight'&&ST.page<ST.pages.length-1){goPage(ST.page+1)}
    else if(e.key==='ArrowLeft'&&ST.page>0){goPage(ST.page-1)}
  });
  document.getElementById('sshare').addEventListener('click',function(){window.Seerah.share(STORY[ST.id].name,'/sahaba/'+PBY[ST.id].slug+'/')});

  function storyListHtml(id){
    var d=STORY[id], h='<ul class="scenes">';
    d.scenes.forEach(function(s,i){
      h+='<li><button class="scene" type="button" data-page="'+(i+1)+'"><div class="when">'+s.when+'</div><div class="t">'+s.title+'</div>'+(s.from?'<div class="d">With '+s.fname+'</div>':'')+'</button></li>';
    });
    return h+'</ul>';
  }

  setMarker(0,false);
  var firstPane='people'; try{if(localStorage.getItem('sahabaPane')==='time'){firstPane='time'}}catch(e){}
  showPane(firstPane);
  renderPeople();
  if(wide.matches&&!chartReady){fitChart()}
  wide.addEventListener('change',function(){fitChart();renderPeople()});
  fitW=scroller.clientWidth;
  /* Offline, a story's own page that was never opened shows this page instead: go to that story. */
  var own=location.pathname.match(/^\/sahaba\/([a-z-]+)\/$/);
  if(own){history.replaceState(null,'','/sahaba/#'+own[1])}
  fromAddress();
})();

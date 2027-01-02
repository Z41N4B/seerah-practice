/* The Sahaba Timeline: one row for each person (their name, and their life beside it), the card for each person, and the story reader.
   The people are in people.js, the pictures in art.js, and each story in stories/<id>.json (loaded when it is opened). */
(function(){
  var D=window.SAHABA, GROUPS=D.GROUPS, EVENTS=D.EVENTS, PEOPLE=D.PEOPLE, ISLAM=D.ISLAM, FATHERS=D.FATHERS, TEACH=D.TEACH;
  var icon=window.Seerah.icon, toast=window.Seerah.toast;
  function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function $(id){return document.getElementById(id)}
  /* last: people born after this year are left out, when that is before the end of the ruler. */
  /* The years each zoom shows, and how far apart the years on the ruler are. */
  var RANGES={all:{lo:-75,hi:310,step:50},sahaba:{lo:-75,hi:100,step:25},prophet:{lo:-55,hi:15,last:11,step:10},hijra:{lo:-75,hi:3,last:0,step:25}};
  function label(v){return v<0?(-v)+' BH':(v===0?'Hijra':v+' AH')}
  function islamLine(p){
    if(p.prophet){return 'First revelation: about '+label(-13)+' · at the age of 40'}
    var s=ISLAM[p.id];
    return 'Became Muslim: about '+label(s.y)+' · '+s.n;
  }
  function fatherLine(p){
    var f=FATHERS[p.id];
    if(!f){return ''}
    if(!f.n){return 'Father: '+f.note}
    return (p.fem?'Daughter of ':'Son of ')+f.n+' <span class="ar" lang="ar" dir="rtl">'+f.ar+'</span>'+(f.note?' · '+f.note:'');
  }

  /* How old someone was in a year. The Prophet ﷺ was fifty-three at the Hijra and passed away at sixty-three, ten years later, in 11 AH
     (Sahih al-Bukhari 3902), so his years in Madinah are counted from the Hijra itself. */
  function ageIn(p,v){return Math.round(v-p.born)-((p.prophet||p.name==='The Prophet Muhammad ﷺ')&&v>0?1:0)}
  var chart=$('chartbox'), rows=$('rows'), prow=$('prow'), slider=$('slider'), sheet=$('sheet'), sheetBody=$('sheetBody'), find=$('find');
  var state={m:0,sel:null,focus:null,alive:false};
  var wide=window.matchMedia('(min-width:1000px)'), narrow=window.matchMedia('(max-width:759.98px)');
  var PBY={};PEOPLE.forEach(function(p,i){p.i=i;PBY[p.id]=p});

  /* What is shown: one colour or all, the order, and the zoom. Saved on this device. */
  var VIEW={g:null,hideRead:false,sort:'order',zoom:'all'};
  try{var sv=JSON.parse(localStorage.getItem('sahabaView')||'null');if(sv){
    /* The colour is not kept: every visit starts with everyone, so nobody seems to be missing. */
    /* hideRead is from a button that is gone. It is kept as it was saved, but hides nobody. */
    VIEW.hideRead=sv.hideRead===true;
    VIEW.sort=sv.sort==='az'||sv.sort==='lived'?sv.sort:'order';VIEW.zoom=RANGES[sv.zoom]?sv.zoom:'all';
  }}catch(e){}
  function readSet(){try{return JSON.parse(localStorage.getItem('sahabaRead')||'{}')||{}}catch(e){return {}}}
  function teachersOf(id){return (TEACH[id]||[]).filter(function(t){return PBY[t]})}
  function studentsOf(id){return PEOPLE.filter(function(q){return (TEACH[q.id]||[]).indexOf(id)>=0}).map(function(q){return q.id})}
  function teachHtml(p){
    var from=teachersOf(p.id), to=studentsOf(p.id);
    if(!from.length&&!to.length){return ''}
    function list(ids){return '<div class="plinks">'+ids.map(function(id){var q=PBY[id];return '<button class="plink" type="button" data-pid="'+id+'"><span class="pdot bg-'+q.g+'"></span>'+q.en+'</button>'}).join('')+'</div>'}
    var h='<h3>Teachers and students</h3><p class="meta" style="margin:0 0 6px">Tap a name to follow the chain of learning back to the Companions.</p>';
    if(from.length){h+='<p class="plab">Learnt from</p>'+list(from)}
    if(to.length){h+='<p class="plab">Taught</p>'+list(to)}
    return h+'<button class="tl" type="button" data-focus="'+p.id+'">See their lives together on the timeline</button>';
  }

  /* Names are matched without marks, "al-" and doubled letters, so small spelling differences still find the person. */
  function norm(t){return t.toLowerCase().replace(/[\u2018\u2019'`\u02bf\u02be]/g,'').replace(/\b(al|ad|ar|as|an|at|az|ash|adh|ath)-/g,'').replace(/[^a-z\u0600-\u06ff ]+/g,' ').replace(/[\u064b-\u0652]/g,'').replace(/(\w)h\b/g,'$1').replace(/(\w)\1/g,'$1').replace(/\s+/g,' ').trim()}
  PEOPLE.forEach(function(p){p.key=norm(p.en+' '+p.lab+' '+p.ar)});

  /* ===== The chart ===== */
  var range=RANGES.all, shown=[], heads=[], laneW=600;
  function pct(v){return (v-range.lo)/(range.hi-range.lo)*100}
  function inRange(p,r){return p.died>=r.lo&&p.born<=(r.last!=null?r.last:r.hi)}
  /* A person's life: the bar fades where a year is only an estimate, and slowly where sources differ on the birth year. */
  function lifeHtml(p){
    var a=pct(p.born), b=pct(p.died), f=8, end=p.dApprox?f:0;
    var solid=p.bornAlt?((p.bornAlt-p.born)/(p.died-p.born)*100).toFixed(1)+'%':f+'px';
    var mask='linear-gradient(90deg,transparent,#000 '+solid+',#000 calc(100% - '+end+'px),transparent)';
    var h='<span class="bars"><span class="life'+(p.ten||p.wife?' thick':'')+'" style="left:calc('+a.toFixed(2)+'% - '+f+'px);width:calc('+(b-a).toFixed(2)+'% + '+(f+end)+'px);-webkit-mask-image:'+mask+';mask-image:'+mask+'"></span>';
    if(p.prophet){h+='<span class="thread" style="left:'+a.toFixed(2)+'%;width:'+(b-a).toFixed(2)+'%"></span>'}
    /* A dot where they became Muslim: lighter when the year is not sure, and none for those who were children then. */
    var im=ISLAM[p.id];
    if(im&&!im.c&&im.y>p.born&&im.y<=p.died){h+='<i class="mdot'+(im.u?' unsure':'')+'" style="left:'+pct(im.y).toFixed(2)+'%" title="Became Muslim: about '+label(im.y)+(im.u?' (not sure of the year)':'')+'"></i>'}
    h+='</span>';
    if(p.died<=range.hi){h+=b>86?'<small class="end under">'+label(p.died)+'</small>':'<small class="end" style="left:calc('+b.toFixed(2)+'% + 14px)">'+label(p.died)+'</small>'}
    /* The birth year goes before the line, or under its start when there is no room. Every birth year is an estimate, so it has a ~. */
    if(p.born>=range.lo){var bt='~'+(p.bornAlt?String(label(p.born)).replace(/ (BH|AH)$/,'')+' or '+label(p.bornAlt):label(p.born)), room=a/100*laneW>bt.length*6.5+22;
      h+=room?'<small class="end" style="right:calc('+(100-a).toFixed(2)+'% + 12px)">'+bt+'</small>':'<small class="end start" style="left:calc('+a.toFixed(2)+'% - 8px)">'+bt+'</small>'}
    return h+'<b class="now"></b>';
  }
  /* On a phone each life has its own full-width bar, from birth to death, that fills up to the picked year. */
  function lived(p,v){return Math.max(0,Math.min(100,(v-p.born)/(p.died-p.born)*100))}
  function ownHtml(p){
    var im=ISLAM[p.id], dot=im&&!im.c&&im.y>p.born&&im.y<=p.died;
    var b='~'+(p.bornAlt?String(label(p.born)).replace(/ (BH|AH)$/,'')+' or '+label(p.bornAlt):label(p.born));
    return '<span class="own" aria-hidden="true"><span class="track'+(p.ten||p.wife?' thick':'')+'"><i class="fill"></i>'+(dot?'<i class="mdot'+(im.u?' unsure':'')+'" style="left:'+lived(p,im.y).toFixed(2)+'%"></i>':'')+'</span><span class="ends"><small>Born '+b+'</small><small>'+(p.prophet?'Passed away ':'Died ')+label(p.died)+'</small></span></span><span class="age" aria-hidden="true"><b></b><small></small></span>';
  }
  /* When they became Muslim, in a few words, for the rows in that order. */
  function whenMuslim(p){
    var im=ISLAM[p.id]; if(!im||p.g==='purple'||p.g==='indigo'){return ''}
    if(im.c&&/^born|from birth/.test(im.n)){return 'Born into a Muslim home'}
    return 'Muslim '+(im.c?'as a child, ':'')+(im.y===0?'in the year of the Hijra':'about '+label(im.y))+(im.u?' (not sure)':'');
  }
  function rowHtml(p,read,rel,when){
    var tag=p.prophet?'The Seerah, told through the Companions':p.ten?'Promised Paradise':p.wife?'Mother of the Believers':p.tag||'';
    return '<li class="row" data-id="'+p.id+'" style="--c:var(--'+p.g+')"><button type="button" class="person"><span class="nm"><b>'+p.en+'</b>'+(read?'<em>'+icon('check')+'<span class="sr">story read</span></em>':'')+(rel?'<span class="rel">'+rel+'</span>':'')+'</span><span class="sub"><span class="ar" lang="ar" dir="rtl">'+p.ar+'</span>'+(tag?'<small>'+tag+'</small>':'')+(when?'<small class="when">'+when+'</small>':'')+'</span><span class="sr">. Born about '+label(p.born)+', died '+(p.dApprox?'about ':'')+label(p.died)+'</span></button><span class="lane" aria-hidden="true">'+lifeHtml(p)+'</span>'+ownHtml(p)+'</li>';
  }
  /* In the order they became Muslim, the rows sit under these headings. */
  function sectionOf(p){
    if(p.g==='indigo'){return 'The great imams'}
    if(p.g==='purple'){return "The tabi'een, the next generation"}
    var y=ISLAM[p.id].y;
    return y<=-12?'The very first Muslims, about 13 BH':y<=-3?'The next years in Makkah, 11 to 3 BH':y<0?'In Madinah before the Hijra, 2 to 1 BH':y<=6?'After the Hijra, up to 6 AH':'Later years, 7 to 10 AH';
  }
  function draw(){
    var R=readSet(), q=norm(find.value||''), words=q?q.split(' '):[], fid=state.focus, from=fid?teachersOf(fid):[], to=fid?studentsOf(fid):[];
    var pick=PEOPLE.filter(function(p){
      if(p.prophet){return false}
      if(q){return words.every(function(w){return p.key.indexOf(w)>=0})}
      if(fid){return p.id===fid||from.indexOf(p.id)>=0||to.indexOf(p.id)>=0}
      return !VIEW.g||p.g===VIEW.g;
    });
    /* A closer zoom leaves out those who lived later. It opens out when that would hide someone who was asked for. */
    var z=RANGES[VIEW.zoom], inside=pick.filter(function(p){return inRange(p,z)});
    var needAll=(q||fid)?inside.length<pick.length:!inside.length&&pick.length>0;
    range=needAll?RANGES.all:z; shown=needAll?pick:inside;
    var later=pick.length-shown.length, sort=fid&&!q?'lived':VIEW.sort;
    shown=shown.slice();
    if(sort==='az'){shown.sort(function(a,b){return norm(a.en).localeCompare(norm(b.en))})}
    else if(sort==='lived'){shown.sort(function(a,b){return a.born-b.born||a.died-b.died})}
    var h='', last=null, count={};
    var heading=sort==='order'&&!q;
    if(heading){shown.forEach(function(p){var s=sectionOf(p);count[s]=(count[s]||0)+1})}
    shown.forEach(function(p){
      var s=heading&&sectionOf(p);
      if(heading&&s!==last){h+='<li class="sec"><h2>'+s+'</h2><span>'+count[s]+'</span></li>';last=s}
      h+=rowHtml(p,R[p.id]===1,fid&&!q?(from.indexOf(p.id)>=0?'Teacher':to.indexOf(p.id)>=0?'Student':''):'',sort==='order'&&!q?whenMuslim(p):'');
    });
    laneW=$('ruler').clientWidth||laneW;
    /* On a wide screen the card takes 424px when it opens, so leave the birth years room for that. */
    if(wide.matches&&!document.body.classList.contains('sheet-open')){laneW-=424}
    rows.innerHTML=h||'<li class="none">'+(q?'No one with that name yet':'No one left to show')+'</li>';
    prow.innerHTML=rowHtml(PBY.prophet,false,'');
    chart.style.setProperty('--h',pct(0)+'%');
    var ticks='', lines='';
    for(var t=Math.ceil(range.lo/range.step)*range.step;t<=range.hi;t+=range.step){
      var x=pct(t); if(x<3||x>99){continue}
      ticks+='<span style="left:'+x.toFixed(2)+'%">'+label(t)+'</span>';
      lines+='<i'+(t===0?' class="hij"':'')+' style="left:'+x.toFixed(2)+'%"></i>';
    }
    $('ruler').innerHTML=ticks; $('ruler').classList.toggle('far',range===RANGES.all); $('gridlines').innerHTML=lines;
    slider.min=range.lo; slider.max=range.hi;
    PEOPLE.forEach(function(p){p.row=null});
    [].forEach.call(chart.querySelectorAll('.row'),function(n){var p=PBY[n.getAttribute('data-id')];p.row=n;p.now=n.querySelector('.now');p.fill=n.querySelector('.fill');p.age=n.querySelector('.age')});
    heads=[].slice.call(rows.querySelectorAll('.sec'));
    viewUI(q,fid,later);
    markSelected(state.sel); showMoments();
    setMarker(state.m);
  }

  /* The menu of groups, and the key */
  var keylist=$('keylist'), sortSel=$('sortSel'), zoomSel=$('zoomSel'), groupSel=$('groupSel');
  groupSel.innerHTML='<option value="">Everyone</option>'+Object.keys(GROUPS).filter(function(k){return k!=='green'}).map(function(k){return '<option value="'+k+'">'+GROUPS[k].label+'</option>'}).join('');
  /* The key starts with the colours: the Prophet's ﷺ line, then each group and what it means. */
  ['green'].concat(Object.keys(GROUPS).filter(function(k){return k!=='green'})).forEach(function(k){
    var li=document.createElement('li');
    li.innerHTML='<i class="bg-'+k+'" style="height:'+GROUPS[k].w+'px"></i><span><b>'+GROUPS[k].label+'</b>'+(GROUPS[k].about?': '+GROUPS[k].about:'')+'</span>';
    keylist.appendChild(li);
  });
  ['<b class="lgdot"></b>Became Muslim (no dot if they were a child then)',
   '<b class="lgdot unsure"></b>Lighter dot: the year they became Muslim is not sure',
   '<i class="dots"></i>A fading end: we are not sure exactly when they were born or died, so ages are approximate',
   '<i style="height:12px;background:var(--ink-soft)"></i>Thicker line: the ten promised Paradise, and the wives of the Prophet ﷺ',
   '<b class="lgage">23</b>How old they were, roughly, in the year you picked',
   '<b class="lgyr">~23 BH</b>About when they were born. The ~ means it is an estimate',
   '<b class="lgyr">2–4</b>Tap a person to see the scenes of their story, by number, under their line. Tap a number to open that scene',
   '<b class="lgyr">32 AH</b>The year they died. BH means before the Hijra, and AH means after it'
  ].forEach(function(t,i){var li=document.createElement('li');li.innerHTML=t;if(i===2||i===6){li.className='onwide'}keylist.appendChild(li);
    /* On a phone each life is a bar of its own that fills up. */
    if(i===1){var f=document.createElement('li');f.className='onphone';f.innerHTML='<i style="height:8px;background:linear-gradient(90deg,var(--ink-soft) 60%,var(--rule) 60%)"></i>Each bar is one whole life, from birth to death. The dark part is how much of it had passed by the year you picked. A long life and a short life have bars of the same length';keylist.appendChild(f)}
  });

  var showAll=$('showall'), aliveBtn=$('alivebtn'), viewNote=$('viewnote');
  function pressed(sel,attr,val){[].forEach.call(document.querySelectorAll(sel),function(b){b.setAttribute('aria-pressed',String(b.getAttribute(attr)===val))})}
  function viewUI(q,fid,later){
    sortSel.value=VIEW.sort; zoomSel.value=range===RANGES[VIEW.zoom]?VIEW.zoom:'all';
    /* The groups follow the years picked: each shows how many people it has then, and an empty one is left out. */
    var here=PEOPLE.filter(function(p){return !p.prophet&&inRange(p,range)});
    [].forEach.call(groupSel.options,function(o){
      var n=o.value?here.filter(function(p){return p.g===o.value}).length:here.length;
      o.textContent=(o.value?GROUPS[o.value].label:'Everyone')+' ('+n+')'; o.hidden=o.disabled=!n;
    });
    groupSel.value=VIEW.g||'';
    $('groupDot').hidden=!VIEW.g; $('groupDot').className='pdot'+(VIEW.g?' bg-'+VIEW.g:'');
    /* The way out of one person's teachers and students. A group, a search and the years each have their own way back. */
    showAll.hidden=!fid||!!q;
    var parts=[];
    if(q){parts.push(shown.length+(shown.length===1?' person':' people')+' with that name')}
    else if(fid){parts.push(PBY[fid].en+', with teachers and students')}
    else{
      if(VIEW.g){parts.push(GROUPS[VIEW.g].about)}
    }
    viewNote.parentNode.classList.toggle('hiding',!!(fid||q));
    viewNote.parentNode.hidden=!parts.length;
    viewNote.textContent=parts.join(' ');
  }
  function applyView(){save('sahabaView',VIEW);draw()}
  function clearAsk(){find.value='';state.focus=null}
  /* The year before a group moved it, to go back to when everyone is shown again. */
  var movedFrom=null;
  function backToYear(){if(movedFrom!==null){setMarker(movedFrom);movedFrom=null}}
  groupSel.addEventListener('change',function(){
    clearAsk(); VIEW.g=groupSel.value||null; applyView();
    /* Most of the later groups were not born at the Hijra, so go to the year when most of them were alive. */
    if(VIEW.g){
      var al=function(y){return shown.filter(function(p){return y>=p.born&&y<=p.died}).length}, best=state.m;
      if(al(best)<shown.length/3){for(var y=range.lo;y<=range.hi;y++){if(al(y)>al(best)){best=y}} if(movedFrom===null){movedFrom=state.m} setMarker(best)}
    }else{backToYear()}
  });
  showAll.addEventListener('click',function(){clearAsk();VIEW.g=null;VIEW.zoom='all';applyView();backToYear();find.focus({preventScroll:true})});
  function setAlive(on){
    state.alive=on; aliveBtn.textContent=on?'Show everyone again':'Show only them'; aliveBtn.classList.toggle('on',on); chart.classList.toggle('aliveonly',on); setMarker(state.m);
  }
  aliveBtn.addEventListener('click',function(){setAlive(!state.alive)});
  /* The last year is when the last person on the timeline died. */
  zoomSel.querySelector('[value=all]').textContent='All years, up to '+label(Math.max.apply(null,PEOPLE.map(function(p){return p.died})));
  sortSel.addEventListener('change',function(){state.focus=null;VIEW.sort=sortSel.value;applyView()});
  zoomSel.addEventListener('change',function(){
    clearAsk(); VIEW.zoom=zoomSel.value;
    var r=RANGES[VIEW.zoom];
    /* A group with nobody in these years goes back to everyone. */
    if(VIEW.g&&!PEOPLE.some(function(p){return p.g===VIEW.g&&inRange(p,r)})){VIEW.g=null} state.m=Math.max(r.lo,Math.min(r.last!=null?r.last:r.hi,state.m)); applyView(); if(!VIEW.g){backToYear()}
  });
  find.addEventListener('input',function(){state.focus=null;draw()});
  find.addEventListener('keydown',function(e){
    if(e.key==='Enter'){e.preventDefault();var f=rows.querySelector('.person');if(f){f.focus()}}
    else if(e.key==='Escape'&&find.value){e.preventDefault();e.stopPropagation();find.value='';draw()}
  });
  /* A story counts as read when its last page is reached (sent from the story reader below). */
  window.addEventListener('sahaba-read',draw);

  /* event chips */
  var chips=$('chips'), byYear={}, years=[];
  EVENTS.forEach(function(e){if(!byYear[e.v]){byYear[e.v]=[];years.push(e.v)}byYear[e.v].push(e.s)});
  chips.innerHTML=years.map(function(v){return '<button class="chip" type="button" data-v="'+v+'" aria-pressed="false"><span>'+byYear[v].join(' · ')+'</span>'+(v===0?'':'<small>'+label(v)+'</small>')+'</button>'}).join('');
  chips.addEventListener('click',function(e){var b=e.target.closest('.chip');if(b){goYear(Number(b.getAttribute('data-v')))}});
  /* Arrows for the events that do not fit. An arrow is off when there is nothing more on its side. */
  function chipEnds(){$('chipPrev').disabled=chips.scrollLeft<4;$('chipNext').disabled=chips.scrollLeft>chips.scrollWidth-chips.clientWidth-4}
  function chipMove(d){chips.scrollBy({left:d*chips.clientWidth*.8,behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  $('chipPrev').addEventListener('click',function(){chipMove(-1)});
  $('chipNext').addEventListener('click',function(){chipMove(1)});
  chips.addEventListener('scroll',chipEnds,{passive:true});
  window.addEventListener('resize',chipEnds);
  function eventsAt(v){return EVENTS.filter(function(e){return e.v===v}).map(function(e){return e.n})}

  /* The phone's year picker: one event at a time, with arrows, and a menu of them all. */
  var evSel=$('evSel');
  evSel.innerHTML='<option value="" disabled hidden>Pick an event</option>'+years.map(function(v){return '<option value="'+v+'">'+eventsAt(v).join(' · ')+(v===0?'':' ('+label(v)+')')+'</option>'}).join('');
  evSel.addEventListener('change',function(){goYear(Number(evSel.value))});
  function lastYear(){return range.last!=null?range.last:range.hi}
  function nextEvent(d){
    var l=years.filter(function(y){return d<0?y<state.m&&y>=range.lo:y>state.m&&y<=lastYear()});
    return l.length?(d<0?l[l.length-1]:l[0]):null;
  }
  $('evPrev').addEventListener('click',function(){var y=nextEvent(-1);if(y!==null){goYear(y)}});
  $('evNext').addEventListener('click',function(){var y=nextEvent(1);if(y!==null){goYear(y)}});
  function stepUI(v,yr){
    var e=EVENTS.filter(function(x){return x.v===v});
    $('evName').textContent=!e.length?yr:e.map(function(x){return e.length>2?x.s:x.n}).join(' · ');
    $('evYear').textContent=!e.length?'Tap to pick an event':v===0?'The Hijri years start here':yr;
    $('evName').classList.toggle('long',$('evName').textContent.length>30);
    evSel.value=e.length?String(v):'';
    $('evPrev').disabled=nextEvent(-1)===null; $('evNext').disabled=nextEvent(1)===null;
  }

  /* Move the year line: everyone alive then shows their age on it, and the others go quiet. */
  function setMarker(v){
    v=Math.max(range.lo,Math.min(range.hi,Math.round(v)));
    state.m=v; slider.value=v;
    chart.style.setProperty('--m',pct(v)+'%');
    var alive=0, all=[PBY.prophet].concat(shown);
    all.forEach(function(p){
      var on=v>=p.born&&v<=p.died; if(on&&p!==PBY.prophet){alive++}
      p.row.classList.toggle('off',!on);
      p.now.textContent=on?ageIn(p,v):'';
      p.fill.style.width=lived(p,v).toFixed(2)+'%';
      p.age.firstChild.textContent=on?ageIn(p,v):'';
      p.age.lastChild.textContent=on?(ageIn(p,v)===1?'year old':'years old'):v<p.born?'not born yet':'passed away';
    });
    /* Each heading counts the people on show under it, and goes when there are none. */
    heads.forEach(function(n){
      var c=0; for(var x=n.nextElementSibling;x&&!x.classList.contains('sec');x=x.nextElementSibling){if(!state.alive||!x.classList.contains('off')){c++}}
      n.hidden=!c; n.querySelector('span').textContent=c;
    });
    var yr=v===0?'Hijra':(v<0?(-v)+' years before the Hijra':'Year '+v+' AH');
    slider.setAttribute('aria-valuetext',yr);
    $('yr').textContent=yr; $('knob').textContent=label(v);
    $('evt').textContent=eventsAt(v).join(' · '); stepUI(v,yr);
    $('count').textContent=alive+' of '+shown.length+' alive';
    pressed('.chip','data-v',String(v));
    /* Keep the picked event in sight in its row, or the last event before the picked year. */
    var c=chips.querySelector('[aria-pressed="true"]');
    if(!c){for(var i=0;i<years.length&&years[i]<=v;i++){c=chips.children[i]} c=c||chips.children[0]}
    if(c){chips.scrollLeft=c.offsetLeft-chips.offsetLeft-(chips.clientWidth-c.offsetWidth)/2}
  }
  /* Go to a year, zooming out first if it is not on show. */
  function goYear(v,scroll){
    movedFrom=null;
    if(v<range.lo||v>range.hi){VIEW.zoom='all';save('sahabaView',VIEW);draw()}
    setMarker(v);
    if(scroll){toChart()}
  }
  function toChart(){var t=$('bar').parentNode.getBoundingClientRect().top;if(t>0||$('bar').getBoundingClientRect().bottom<0){window.scrollTo(0,window.scrollY+t)}}
  slider.addEventListener('input',function(){movedFrom=null;setMarker(Number(slider.value))});

  function personById(id){return PBY[id]}
  function span(p){
    var b='about '+label(p.born), d=(p.dApprox?'about ':'')+label(p.died);
    if(p.bornAlt){return 'Born about '+label(p.born)+' or '+label(p.bornAlt)+', died '+d+' (about '+Math.round(p.died-p.born)+' or '+Math.round(p.died-p.bornAlt)+' years)'}
    return 'Born '+b+', died '+d+' (about '+ageIn(p,p.died)+' years)';
  }
  function markSelected(id){
    [].forEach.call(chart.querySelectorAll('.row'),function(n){n.classList.toggle('sel',id!==null&&n.getAttribute('data-id')===id)});
  }
  /* Mark or unmark a story as read, by hand. Finishing a story also marks it. Saved on this device. */
  function readBtn(id){
    var on=readSet()[id]===1;
    return '<button class="readtog" type="button" data-read="'+id+'" aria-pressed="'+on+'">'+(on?'✓ I have read this story · tap to unmark':'Mark this story as read')+'</button>';
  }
  sheetBody.addEventListener('click',function(e){
    var b=e.target.closest('[data-read]'); if(!b){return}
    var id=b.getAttribute('data-read'), R=readSet();
    if(R[id]===1){delete R[id]}else{R[id]=1;window.Seerah.storyDone(id)}
    try{localStorage.setItem('sahabaRead',JSON.stringify(R))}catch(err){}
    b.outerHTML=readBtn(id);
    window.dispatchEvent(new Event('sahaba-read'));
  });
  /* The dated scenes of the chosen person's story, under their line. Scenes too close together to tap share one button.
     The card lists every scene too, so these are extra, and screen readers use the card. */
  function showMoments(){
    [].forEach.call(rows.querySelectorAll('.moments'),function(n){n.parentNode.classList.remove('told');n.remove()});
    var p=PBY[state.sel]; if(!p||p.prophet||!p.row||!STORY[p.id]){return}
    /* On a phone they sit along the person's own bar. */
    var lane=p.row.querySelector(narrow.matches?'.own':'.lane'), w=lane.clientWidth, groups=[], last=null;
    STORY[p.id].scenes.map(function(s,i){return {s:s,i:i,x:(narrow.matches?lived(p,s.v):pct(s.v))/100*w}})
      .filter(function(m){return m.s.v>=p.born&&m.s.v<=p.died&&m.s.v>=range.lo&&m.s.v<=range.hi})
      .sort(function(a,b){return a.s.v-b.s.v||a.i-b.i})
      .forEach(function(m){if(last&&m.x-last[0].x<44){last.push(m)}else{groups.push(last=[m])}});
    if(!groups.length){return}
    var box=document.createElement('span'); box.className='moments';
    groups.forEach(function(g){
      var b=document.createElement('button'), n=g.map(function(m){return m.i+1}), lo=Math.min.apply(null,n), hi=Math.max.apply(null,n);
      b.type='button'; b.tabIndex=-1; b.setAttribute('data-moment',g[0].i+1);
      b.style.left=((g[0].x+g[g.length-1].x)/2/w*100).toFixed(2)+'%';
      b.textContent=lo===hi?lo:hi-lo+1===n.length?lo+'–'+hi:n.length+' scenes';
      b.title=g.map(function(m){return (m.i+1)+'. '+m.s.title+' ('+label(m.s.v)+')'}).join('\n');
      box.appendChild(b);
    });
    lane.appendChild(box); lane.classList.add('told');
  }
  var lastW=window.innerWidth;
  window.addEventListener('resize',function(){if(window.innerWidth!==lastW){lastW=window.innerWidth;draw()}});
  function openSheet(p){
    state.sel=p.id;
    markSelected(p.id);
    var tag='';
    if(p.tag){tag='<p class="meta"><strong>'+p.tag+'</strong></p>'}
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
      else{note='aged about '+ageIn(p,e.v)+(p.bornAlt&&e.v>p.bornAlt?' or '+Math.round(e.v-p.bornAlt):'');on=true}
      h+='<li class="'+(on?'':'off')+'"><button class="evbtn" type="button" data-v="'+e.v+'"><span class="pip'+(on?' on':'')+'"></span><span class="name">'+e.n+' <small>('+label(e.v)+')</small></span><em>'+note+'</em></button></li>';
    });
    h+='</ul>';
    h+='<h3>Scenes from the book</h3>';
    h+='<div id="sceneList"><p class="todo">Loading the scenes…</p></div>';
    h+='<h3>About these dates</h3><p class="todo">Birth: '+(p.bornNote?(p.bornAlt?'sources differ: '+p.bornNote+'. The line fades in between the two possible years':p.bornNote):'an estimate')+'. Death: '+(p.diedNote?'sources differ: '+p.diedNote:p.dApprox?'approximate':'fairly well recorded')+'. The year each person became Muslim is often an estimate too, and the order of the very first Muslims differs between sources.</p>';
    if(p.page){h+='<p class="meta" style="margin-top:12px">Suwar min Hayat al-Sahaba · page '+p.page+'</p>'}
    else if(p.src){h+='<p class="meta" style="margin-top:12px">'+p.src+'</p>'}
    if(!sheet.classList.contains('open')){sheetFrom=document.activeElement}
    sheetBody.innerHTML=h;
    sheet.scrollTop=0;
    loadStory(p.id).then(function(){
      var box=document.getElementById('sceneList');
      if(state.sel===p.id&&box){box.innerHTML=storyListHtml(p.id)}
      if(state.sel===p.id){showMoments();if(p.row&&!p.prophet&&!narrow.matches){p.row.scrollIntoView({block:'nearest'})}}
    },function(){var box=document.getElementById('sceneList');if(state.sel===p.id&&box){box.innerHTML='<p class="todo">The scenes could not be loaded. Please check your connection.</p>'}});
    sheet.classList.add('open');
    document.body.classList.add('sheet-open');
    if(narrow.matches){cardPage(true)}
    else if(p.row&&!p.prophet){p.row.scrollIntoView({block:'nearest'})}
    document.getElementById('closeBtn').addEventListener('click',closeSheet);
    document.getElementById('closeBtn').focus({preventScroll:true});
    var eb=sheetBody.querySelectorAll('.evbtn');
    for(var j=0;j<eb.length;j++){
      eb[j].addEventListener('click',function(){
        var y=Number(this.getAttribute('data-v')); window.SahabaTimeline.toList();
        /* From the wavy timeline, the list may be hiding this person: show everyone again. */
        if(!p.row){clearAsk();VIEW.g=null;VIEW.zoom='all';applyView()}
        /* The card hides the timeline on a phone, so close it and show the person in that year. */
        if(narrow.matches){sheetFrom=null;closeSheet();goYear(y);(p.prophet?chart:p.row).scrollIntoView({block:p.prophet?'start':'center'});p.row.querySelector('.person').focus({preventScroll:true})}
        else{goYear(y,true)}
      });
    }
    var pl=sheetBody.querySelectorAll('.plink');
    for(var k=0;k<pl.length;k++){
      pl[k].addEventListener('click',function(){var q=PBY[this.getAttribute('data-pid')];if(q){openSheet(q)}});
    }
  }
  var sheetFrom=null;
  /* On a phone the card fills the screen, so the page behind is out of reach and the phone's Back button closes the card. */
  function cardPage(on){
    [].forEach.call(document.querySelectorAll('main,header.top'),function(n){n.inert=on});
    var mine=!!(history.state&&history.state.card);
    if(on&&!mine){history.scrollRestoration='manual';history.pushState({card:true},'')}
    else if(!on&&mine){history.back()}
  }
  window.addEventListener('popstate',function(){
    var st=history.state||{};
    if(!st.card&&!st.story){history.scrollRestoration='auto';if(narrow.matches&&!location.hash&&sheet.classList.contains('open')){closeSheet()}}
  });
  if(history.state&&history.state.card){history.replaceState(null,'')}
  sheetBody.addEventListener('click',function(e){var b=e.target.closest('[data-page]');if(b&&state.sel){openStory(state.sel,Number(b.getAttribute('data-page')))}});
  function closeSheet(){
    state.sel=null; showMoments();
    sheet.classList.remove('open');
    document.body.classList.remove('sheet-open');
    cardPage(false);
    markSelected(null);
    if(sheetFrom&&sheetFrom.isConnected){sheetFrom.focus({preventScroll:true})}
    sheetFrom=null;
  }

  /* Show one person with the people they learnt from and taught, oldest first. */
  sheetBody.addEventListener('click',function(e){
    var b=e.target.closest('[data-focus]'); if(!b){return}
    window.SahabaTimeline.toList(); find.value=''; state.focus=b.getAttribute('data-focus');
    var p=PBY[state.focus]; sheetFrom=null; closeSheet(); draw(); goYear(Math.min(p.died,p.born+20)); window.scrollTo(0,window.scrollY+viewNote.getBoundingClientRect().top-8); showAll.focus({preventScroll:true});
  });
  chart.addEventListener('click',function(e){var mo=e.target.closest('[data-moment]');if(mo){openStory(state.sel,Number(mo.getAttribute('data-moment')));return}var r=e.target.closest('.row');if(r){openSheet(PBY[r.getAttribute('data-id')])}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet.classList.contains('open')&&!document.querySelector('dialog[open]')){closeSheet()}});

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
      var u=new SpeechSynthesisUtterance(text.replace(/ﷺ|عليه السلام/g,' peace be upon him'));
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
  /* A story opened from the home page, a learning path or the questions (?from=…) goes back there when it is closed. */
  function cameFrom(){var m=/[?&]from=(today|questions|bookmarks|path-[a-z-]+)(&|$)/.exec(location.search);return m&&m[1]}
  function goBack(){
    var f=cameFrom();
    if(!history.state&&history.length>1&&document.referrer.indexOf(location.origin+'/')===0){history.back()}
    else{location.replace(f==='today'?'/':'/#'+f)}
  }
  function closeStory(){if(storyEl.open){storyEl.close()}}
  storyEl.addEventListener('close',function(){
    stopSpeak(); document.title=pageTitle;
    if(!location.hash){return}
    if(cameFrom()){goBack();return}
    if(history.state&&history.state.story){history.back()}else{history.replaceState(null,'',location.pathname)}
  });
  function fromAddress(){
    var slug=location.hash.slice(1), p=slug&&PEOPLE.filter(function(q){return q.slug===slug})[0];
    if(!p){if(!slug){closeStory()}return}
    if(storyEl.open&&ST.id===p.id){return}
    var last=null; try{last=JSON.parse(localStorage.getItem('sahabaLast')||'null')}catch(e){}
    var at=/[?&]page=(\d{1,3})(&|$)/.exec(location.search);
    if(at){loadStory(p.id).then(function(){openStory(p.id,markPage(p.id,Number(at[1])),true)},function(){openStory(p.id,0,true)});return}
    openStory(p.id,last&&last.id===p.id&&last.page+1<last.of?last.page:0,true);
  }
  window.addEventListener('popstate',fromAddress);
  window.addEventListener('pageshow',function(e){if(e.persisted){fromAddress()}});
  /* Bookmarks (sahabaMarks): pages of stories to come back to, newest first. The scene's title is kept too,
     so a bookmark still finds its scene if scenes are added to the story later. */
  var markBtn=document.getElementById('smark');
  function marks(){try{var m=JSON.parse(localStorage.getItem('sahabaMarks')||'[]');return Array.isArray(m)?m.filter(function(x){return x&&x.id}):[]}catch(e){return []}}
  function pageName(){
    var pg=ST.pages[ST.page];
    return pg.t==='scene'?STORY[ST.id].scenes[pg.i].title:{cover:'The start',lessons:'What can we learn?',quiz:'Quiz time',order:'Put the story in order'}[pg.t];
  }
  // where a bookmark points now: its page if the title still matches, else the scene with that title
  function markPlace(m){
    var s=STORY[m.id].scenes;
    if(s[m.page-1]&&s[m.page-1].title===m.title){return m.page}
    for(var i=0;i<s.length;i++){if(s[i].title===m.title){return i+1}}
    return m.page;
  }
  function markPage(id,page){
    var m=marks().filter(function(x){return x.id===id&&x.page===page})[0];
    return m?markPlace(m):page;
  }
  // two scenes of a long story can share a title, so the place must match too
  function isHere(x){return x.id===ST.id&&x.title===pageName()&&(ST.pages[ST.page].t!=='scene'||markPlace(x)===ST.page)}
  function markAt(){return marks().filter(isHere)[0]}
  function paintMark(){var on=!!markAt();markBtn.setAttribute('aria-pressed',String(on));markBtn.title=on?'Remove this bookmark':'Bookmark this page'}
  markBtn.addEventListener('click',function(){
    var t=pageName(), had=markAt(), m=marks().filter(function(x){return !isHere(x)});
    if(!had){m.unshift({id:ST.id,slug:PBY[ST.id].slug,name:STORY[ST.id].name,page:ST.page,title:t,at:Date.now()})}
    save('sahabaMarks',m.slice(0,50)); paintMark();
    toast(had?'Bookmark removed':'Bookmark saved. Find it on the home page.');
  });
  function lvlButtons(){
    var b=storyEl.querySelectorAll('[data-lvl]');
    for(var i=0;i<b.length;i++){b[i].setAttribute('aria-pressed',String(b[i].getAttribute('data-lvl')===ST.level))}
    storyEl.classList.toggle('kid',ST.level==='kid');
  }
  function miniBar(d,i){
    var span=d.died-d.born, cur=d.scenes[i], dots='';
    d.scenes.forEach(function(s,k){dots+='<i class="md'+(k===i?' on':'')+'" style="left:'+Math.max(0,Math.min(100,((s.v-d.born)/span)*100)).toFixed(1)+'%"></i>'});
    return '<div class="mini" aria-label="Where this scene falls in this life"><div class="mtrack">'+dots+'</div><div class="mlab"><span>Born about '+label(d.born)+'</span><span><b>'+(d.noAge||cur.v<d.born?'':'Aged about '+ageIn(d,cur.v))+'</b></span><span>Died '+label(d.died)+'</span></div></div>';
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
    lvlButtons(); paintMark();
    if(pg.t==='cover'){
      h+='<div class="art">'+ART[d.cover.art||'cover']()+'</div><h2 class="sh">'+d.name+'</h2><div class="ar big" lang="ar" dir="rtl">'+d.ar+' <span class="rad">'+(d.rad||'رضي الله عنه')+'</span></div>';
      h+=withQuotes(d.cover[ST.level],d.cover.quotes);
      h+='<div class="pills">'+d.cover.facts.map(function(f){return '<span class="pill">'+f+'</span>'}).join('')+'</div>';h+=d.tnote?'<p class="tnote">'+d.tnote+'</p>':'<p class="tnote">Retold from pages '+(d.pages||'497–505')+' of the book, in simple words. The quotations are translated as closely as English allows.</p>';
      ST.speak=d.name+'. '+speechOf(d.cover[ST.level],d.cover.quotes);
    }else if(pg.t==='scene'){
      var s=d.scenes[pg.i];
      h+='<div class="art">'+ART[s.art]()+'</div>';
      h+='<div class="pills"><span class="pill">'+s.when+'</span>'+(d.noAge||s.v<d.born?'':'<span class="pill">Aged about '+ageIn(d,s.v)+'</span>')+(s.pg?'<span class="pill">Book p. '+s.pg+'</span>':((s.ssrc||d.src)?'<span class="pill">'+(s.ssrc||d.src)+'</span>':''))+(s.from?'<span class="pill">From '+s.fname+'\'s story</span>':'')+'</div>';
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
    if(ST.pages.length>(narrow.matches?9:18)){
      // Too many pages for dots: a counter, with a short bar showing how far through the story you are.
      dots='<span class="scount" aria-live="polite">'+(ST.page+1)+' of '+ST.pages.length+'<i style="width:'+(((ST.page+1)/ST.pages.length)*100).toFixed(1)+'%"></i></span>';
    }else{
      for(var k=0;k<ST.pages.length;k++){dots+='<button type="button" data-page="'+k+'" aria-label="Page '+(k+1)+'"'+(k===ST.page?' aria-current="true"':'')+'></button>'}
    }
    sDots.innerHTML=dots;
    sPrev.disabled=ST.page===0;
    sNext.textContent=ST.page===ST.pages.length-1?'Finish':'Next';
    /* Reaching the last page counts as having read the story. */
    if(ST.page===ST.pages.length-1&&ST.id!=='prophet'){window.Seerah.storyDone(ST.id);var R=readSet();if(R[ST.id]!==1){R[ST.id]=1;try{localStorage.setItem('sahabaRead',JSON.stringify(R))}catch(e){}window.dispatchEvent(new Event('sahaba-read'))}}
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
    else if(act==='timeline'){history.replaceState(history.state,'',location.pathname+location.hash);var yr=Number(a.getAttribute('data-v'));storyEl.addEventListener('close',function(){setTimeout(function(){if(!wide.matches){closeSheet()}goYear(yr,true)},60)},{once:true});closeStory()}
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

  /* For the wavy timeline (wavy.js), which opens the same cards. */
  window.SahabaTimeline={label:label,open:function(id){openSheet(PBY[id])},close:function(){if(sheet.classList.contains('open')){closeSheet()}},toList:function(){}};

  draw();
  /* Offline, a story's own page that was never opened shows this page instead: go to that story. */
  var own=location.pathname.match(/^\/sahaba\/([a-z-]+)\/$/);
  if(own){history.replaceState(null,'','/sahaba/#'+own[1])}
  fromAddress();
})();

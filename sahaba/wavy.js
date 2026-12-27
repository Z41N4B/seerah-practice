/* The wavy timeline: the first drawing of the Sahaba Timeline, as a simple view of its own with no menus.
   Time runs down, and each life is a wavy line. The years and the Prophet's ﷺ line stay at the left while everyone else moves sideways.
   It is drawn the first time it is opened. Its address is /sahaba/?view=wavy, and a tap on a line opens the same card as the list. */
(function(){
  var D=window.SAHABA, T=window.SahabaTimeline, PEOPLE=D.PEOPLE, ISLAM=D.ISLAM, label=T.label;
  var box=document.getElementById('wavy'), scroller=document.getElementById('wscroll'), openBtn=document.getElementById('wavyBtn'), backBtn=document.getElementById('wavyBack');
  var VMIN=-75, VMAX=310, PX=4, TOP=14, STEP=44, EDGE=12, RW=60, PW=44, CHAR=7.2, WAVE=2.3, LONG=150;
  var H=TOP+(VMAX-VMIN)*PX+250; /* room under the last year for the names */
  function Y(v){return TOP+(v-VMIN)*PX}
  /* A long, gentle wave. Each line starts at its own place in the wave. */
  function wob(p,y){return WAVE*Math.sin(y/LONG*2*Math.PI+p.i*2.1)}
  function curve(p,x,a,b){
    for(var n=Math.max(1,Math.ceil((b-a)/25)),s=(b-a)/n,q=2*Math.PI/LONG,d='',k=0;k<=n;k++){
      var y=a+s*k, c=x+wob(p,y), m=WAVE*q*Math.cos(y*q+p.i*2.1)*s/3;
      if(!k){d='M'+c.toFixed(2)+' '+y.toFixed(1)}
      else{d+='S'+(c-m).toFixed(2)+' '+(y-s/3).toFixed(1)+' '+c.toFixed(2)+' '+y.toFixed(1)}
    }
    return d;
  }
  /* The gold thread wound around the Prophet's ﷺ line: half its turns go behind the line and half in front. */
  function thread(x,a,b,front){
    for(var d='',half=48,s=0,y=a+half/2;y<b-half/2;y+=half,s++){
      if((s%2===0)!==front){continue}
      for(var k=0;k<=16;k++){var th=Math.PI*(s%2===0?k/16:1+k/16);d+=(k?'L':'M')+(x+9*Math.cos(th)).toFixed(1)+' '+Math.min(b,y+half*k/16).toFixed(1)}
    }
    return '<path class="wgold" d="'+d+'"/>';
  }
  function nameAt(p){return Y(p.died)+(p.dApprox?26:14)}
  function life(p,x){
    /* The line fades where a year is only an estimate, and slowly where sources differ on the birth year. */
    var a=Y(p.born), b=Y(p.died), w=p.prophet?12:p.ten||p.wife?10:5.5, top=a-14, end=b+(p.dApprox?14:0), full=p.bornAlt?Y(p.bornAlt):a+4, h='';
    function stop(y,o){return '<stop offset="'+((y-top)/(end-top)).toFixed(4)+'" stop-opacity="'+o+'"/>'}
    h='<linearGradient id="wf-'+p.id+'" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="'+top+'" y2="'+end+'">'+stop(top,0)+stop(full,1)+(p.dApprox?stop(b-4,1)+stop(end,0):'')+'</linearGradient>'+
      '<path style="stroke:url(#wf-'+p.id+')" stroke-width="'+w+'" d="'+curve(p,x,top,end)+'"/>';
    if(p.prophet){h=thread(x,a,b,false)+h+thread(x,a,b,true)}
    var im=ISLAM[p.id];
    if(im&&!im.c&&im.y>p.born&&im.y<=p.died){
      var yi=Y(im.y);
      h+='<circle class="wdot'+(im.u?' unsure':'')+'" cx="'+(x+wob(p,yi)).toFixed(1)+'" cy="'+yi.toFixed(1)+'" r="'+(w>6?7:6)+'"/>';
    }
    return '<g class="wlife" data-id="'+p.id+'" style="--c:var(--'+p.g+')" tabindex="0" role="button" aria-label="'+p.en+', born about '+label(p.born)+', died '+(p.dApprox?'about ':'')+label(p.died)+'">'+
      '<path class="whit" d="M'+x+' '+(a-24)+'V'+(nameAt(p)+p.en.length*CHAR)+'"/>'+h+
      '<text transform="translate('+(x-4)+' '+nameAt(p)+') rotate(90)">'+p.en+'</text></g>';
  }
  /* Everyone has a column, in the same order as the list. */
  function place(){
    var at={}, k=0;
    PEOPLE.forEach(function(p){if(!p.prophet){at[p.id]=EDGE+STEP*(k+++0.5)}});
    return at;
  }
  function svg(w,inner,attrs){return '<svg width="'+w+'" height="'+H+'" viewBox="0 0 '+w+' '+H+'" '+attrs+'>'+inner+'</svg>'}
  function grid(w){
    for(var h='',t=-70;t<=VMAX;t+=10){h+='<path class="'+(t===0?'whij':'wtick')+'" d="M0 '+Y(t)+'H'+w+'"/>'}
    return h;
  }
  var drawn=false;
  function draw(){
    drawn=true;
    at=place();
    var w=EDGE*2, years='', all='', me=PEOPLE.filter(function(p){return p.prophet})[0];
    PEOPLE.forEach(function(p){if(!p.prophet){w=Math.max(w,at[p.id]+STEP/2+EDGE);all+=life(p,at[p.id])}});
    for(var t=-70;t<=VMAX;t+=10){years+='<text class="wyear'+(t===0?' hij':'')+'" x="'+(RW-8)+'" y="'+(Y(t)+4)+'">'+label(t)+'</text>'}
    scroller.innerHTML='<div class="wfix">'+svg(RW,years,'aria-hidden="true"')+svg(PW,grid(PW)+life(me,PW/2),'role="group" aria-label="The life of the Prophet ﷺ"')+'</div>'+
      svg(w,grid(w)+all,'role="group" aria-label="The Companions, the tabi\'een and the imams. Time runs from top to bottom."');
    scroller.scrollTop=Y(-64);
  }
  /* Those who came later are lower down. When a sideways swipe stops where most lines are out of sight, move up or down to them. */
  var at=null, still=0, lastX=0;
  function follow(){
    if(box.hidden||!at||scroller.scrollLeft===lastX){return}
    lastX=scroller.scrollLeft;
    var l=lastX, r=l+scroller.clientWidth-RW-PW, t=scroller.scrollTop, b=t+scroller.clientHeight, tops=[], seen=0;
    PEOPLE.forEach(function(p){
      var x=at[p.id]; if(x==null||x<l||x>r){return}
      tops.push(Y(p.born));
      if(Math.min(b,Y(p.died))-Math.max(t,Y(p.born))>80){seen++}
    });
    if(!tops.length||seen>=tops.length*0.6){return}
    tops.sort(function(a,b){return a-b});
    scroller.scrollTo({top:Math.max(0,tops[Math.floor(tops.length/3)]-50),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
  scroller.addEventListener('scroll',function(){clearTimeout(still);still=setTimeout(function(){if(!grab){follow()}},180)},{passive:true});
  function pick(e){var g=e.target.closest('.wlife');if(g){T.open(g.getAttribute('data-id'))}}
  scroller.addEventListener('click',function(e){if(!moved){pick(e)}});
  scroller.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.closest('.wlife')){e.preventDefault();pick(e)}});
  /* With a mouse, hold and drag to move. Fingers and trackpads scroll by themselves. */
  var grab=null, moved=false;
  scroller.addEventListener('pointerdown',function(e){
    moved=false;
    var r=scroller.getBoundingClientRect();
    if(e.pointerType==='mouse'&&e.button===0&&e.clientX<r.left+scroller.clientWidth&&e.clientY<r.top+scroller.clientHeight){grab={x:e.clientX,y:e.clientY,l:scroller.scrollLeft,t:scroller.scrollTop}}
  });
  window.addEventListener('pointermove',function(e){
    if(!grab){return}
    var dx=e.clientX-grab.x, dy=e.clientY-grab.y;
    if(!moved&&Math.abs(dx)+Math.abs(dy)<6){return}
    moved=true; scroller.classList.add('grabbing'); scroller.scrollLeft=grab.l-dx; scroller.scrollTop=grab.t-dy;
  });
  function letGo(){if(grab&&moved){still=setTimeout(follow,180)}grab=null;scroller.classList.remove('grabbing')}
  window.addEventListener('pointerup',letGo); window.addEventListener('pointercancel',letGo);

  /* The address says which view is on, so the Back button works and the view can be shared. */
  function isWavy(){return new URLSearchParams(location.search).get('view')==='wavy'}
  function sync(){
    var on=isWavy(), was=!box.hidden;
    box.hidden=!on; document.body.classList.toggle('wavyon',on);
    if(on&&!drawn){draw()}
    return on!==was;
  }
  openBtn.addEventListener('click',function(){history.pushState({wavy:true},'','?view=wavy');sync();backBtn.focus({preventScroll:true})});
  function leave(){history.replaceState(null,'',location.pathname);sync()}
  backBtn.addEventListener('click',function(){
    T.close();
    if(history.state&&history.state.wavy){history.back()}else{leave();openBtn.focus({preventScroll:true})}
  });
  window.addEventListener('popstate',function(){if(sync()&&box.hidden){openBtn.focus({preventScroll:true})}});
  /* A button on the card that shows something on the list goes back to the list first. */
  T.toList=function(){if(isWavy()){leave()}};
  sync();
})();

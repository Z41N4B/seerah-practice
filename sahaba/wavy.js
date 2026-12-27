/* The wavy timeline: the first drawing of the Sahaba Timeline, as a simple view of its own with no menus.
   Time runs down, and each life is a wavy line. The years and the Prophet's ﷺ line stay at the left while everyone else moves sideways.
   It is drawn the first time it is opened. Its address is /sahaba/?view=wavy, and a tap on a line opens the same card as the list. */
(function(){
  var D=window.SAHABA, T=window.SahabaTimeline, PEOPLE=D.PEOPLE, ISLAM=D.ISLAM, NEAR=D.NEAR, label=T.label;
  var box=document.getElementById('wavy'), scroller=document.getElementById('wscroll'), openBtn=document.getElementById('wavyBtn'), backBtn=document.getElementById('wavyBack');
  var VMIN=-75, VMAX=310, PX=4, TOP=14, STEP=44, EDGE=12, RW=60, PW=44, CHAR=7.2;
  var H=TOP+(VMAX-VMIN)*PX+250; /* room under the last year for the names */
  function Y(v){return TOP+(v-VMIN)*PX}
  function wob(i,k){return Math.sin(k*1.1+i*2.1)*3.4}
  function steps(a,b){return Math.max(2,Math.ceil((b-a)/26))}
  /* A soft wave through points a little left and right of the middle. */
  function points(p,x,a,b){for(var n=steps(a,b),o=[],k=0;k<=n;k++){o.push([x+wob(p.i,k),a+(b-a)*k/n])}return o}
  function curve(o){
    var d='M'+o[0][0].toFixed(1)+' '+o[0][1].toFixed(1);
    for(var k=1;k<o.length;k++){var m=((o[k-1][1]+o[k][1])/2).toFixed(1);d+='C'+o[k-1][0].toFixed(1)+' '+m+' '+o[k][0].toFixed(1)+' '+m+' '+o[k][0].toFixed(1)+' '+o[k][1].toFixed(1)}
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
  /* Short pieces that get lighter, where a year is only an estimate. */
  function fade(x,from,to,w){
    for(var h='',n=6,k=0;k<n;k++){h+='<path stroke-width="'+w+'" stroke-linecap="butt" opacity="'+(0.7-k*0.12).toFixed(2)+'" d="M'+x.toFixed(1)+' '+(from+(to-from)*k/n).toFixed(1)+'V'+(from+(to-from)*(k+1)/n).toFixed(1)+'"/>'}
    return h;
  }
  function nameAt(p){return Y(p.died)+(p.dApprox?32:14)}
  function life(p,x){
    var a=Y(p.born), b=Y(p.died), w=p.prophet?12:p.ten||p.wife?10:5.5, s=a, o, h='';
    if(p.bornAlt){
      /* Sources differ on the birth year: the line fades in from the earlier year to the later one. */
      s=Y(p.bornAlt); o=points(p,x,s,b); h+=fade(o[0][0],s,a,w);
    }else{o=points(p,x,s,b);h+=fade(o[0][0],s,s-24,w)}
    if(p.dApprox){h+=fade(o[o.length-1][0],b,b+24,w)}
    var line='<path stroke-width="'+w+'" d="'+curve(o)+'"/>';
    h=p.prophet?thread(x,a,b,false)+h+line+thread(x,a,b,true):h+line;
    var im=ISLAM[p.id];
    if(im&&!im.c&&im.y>p.born&&im.y<=p.died){
      var yi=Y(im.y), t=(yi-s)/(b-s)*(o.length-1), k=Math.max(0,Math.min(o.length-2,Math.floor(t))), f=Math.max(0,t-k);
      h+='<circle class="wdot'+(im.u?' unsure':'')+'" cx="'+(o[k][0]+(o[k+1][0]-o[k][0])*f).toFixed(1)+'" cy="'+yi.toFixed(1)+'" r="'+(w>6?7:6)+'"/>';
    }
    return '<g class="wlife" data-id="'+p.id+'" style="--c:var(--'+p.g+')" tabindex="0" role="button" aria-label="'+p.en+', born about '+label(p.born)+', died '+(p.dApprox?'about ':'')+label(p.died)+'">'+
      '<path class="whit" d="M'+x+' '+(a-24)+'V'+(nameAt(p)+p.lab.length*CHAR)+'"/>'+h+
      '<text transform="translate('+(x-4)+' '+nameAt(p)+') rotate(90)">'+p.lab+'</text></g>';
  }
  /* Every Companion has a column. Those who came later go lower down between two columns, near the Companion they were closest to. */
  function place(){
    var at={}, k=0, gaps=[];
    PEOPLE.forEach(function(p){if(!p.prophet&&p.g!=='purple'&&p.g!=='indigo'){at[p.id]=EDGE+STEP*(k+++0.5)}});
    PEOPLE.forEach(function(p){
      if(p.prophet||at[p.id]!=null){return}
      var top=Y(p.born)-34, end=nameAt(p)+p.lab.length*CHAR+16, want=at[NEAR[p.id]], best=-1, far=1e9;
      for(var i=0;i<k-1||best<0;i++){
        var d=want==null?i:Math.abs(EDGE+STEP*(i+1)-want);
        if(d<far&&(gaps[i]||[]).every(function(r){return end<r[0]||top>r[1]})){best=i;far=d}
      }
      (gaps[best]=gaps[best]||[]).push([top,end]); at[p.id]=EDGE+STEP*(best+1);
    });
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
    var at=place(), w=EDGE*2, years='', all='', me=PEOPLE.filter(function(p){return p.prophet})[0];
    PEOPLE.forEach(function(p){if(!p.prophet){w=Math.max(w,at[p.id]+STEP/2+EDGE);all+=life(p,at[p.id])}});
    for(var t=-70;t<=VMAX;t+=10){years+='<text class="wyear'+(t===0?' hij':'')+'" x="'+(RW-8)+'" y="'+(Y(t)+4)+'">'+label(t)+'</text>'}
    scroller.innerHTML='<div class="wfix">'+svg(RW,years,'aria-hidden="true"')+svg(PW,grid(PW)+life(me,PW/2),'role="group" aria-label="The life of the Prophet ﷺ"')+'</div>'+
      svg(w,grid(w)+all,'role="group" aria-label="The Companions, the tabi\'een and the imams. Time runs from top to bottom."');
    scroller.scrollTop=Y(-64);
  }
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
  function letGo(){grab=null;scroller.classList.remove('grabbing')}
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

/* The pictures for the stories. Loaded only when a story is opened. */
window.SAHABA_ART=(function(){
  /* ===== Story mode: pictures show places and things, never people ===== */
  var AC={sky:'#cfe8ee',dusk:'#f6dfb8',night:'#1f2a44',sand:'#ead7a8',sand2:'#d9bd80',green:'#2f8f57',brown:'#8b5a30',teal:'#1d9a93',orange:'#e8922a',gold:'#d9a521',cream:'#fff6e0',ink:'#2b2620'};
  var KID_N=0;
  /* Children's-drawing look: thick wobbly outlines and a crayon grain, applied to every picture */
  function A(inner,lab){
    var id='kid'+(KID_N++);
    var bgm=inner.match(/^<rect width="320" height="190" fill="([^"]+)"/);
    var bg=bgm?bgm[1]:'#cfe8ee';
    var texts=inner.match(/<text[\s\S]*?<\/text>/g)||[];
    inner=inner.replace(/<text[\s\S]*?<\/text>/g,'');
    inner=inner.replace(/<rect width="320" height="190"/g,'<rect x="-12" y="-12" width="344" height="214"');
    inner=inner.replace(/<(path|rect|circle|ellipse)(?![^>]*(?:stroke|opacity|width="344"))/g,'<$1 stroke="#3a2f26" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"');
    var filt='<filter id="'+id+'" x="-5%" y="-5%" width="110%" height="110%">'+
      '<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="w"/>'+
      '<feDisplacementMap in="SourceGraphic" in2="w" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/>'+
      '<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="9" result="g"/>'+
      '<feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 0.1" result="ga"/>'+
      '<feComposite in="d" in2="ga" operator="in"/></filter>';
    return '<svg viewBox="0 0 320 190" role="img" aria-label="'+lab+'" style="background:'+bg+'"><defs>'+filt+'</defs><g filter="url(#'+id+')">'+inner+'</g>'+texts.join('')+'</svg>';
  }
  function cloud(x,y,k){return '<path transform="translate('+x+' '+y+') scale('+k+')" d="M-26 8 Q-32 -6 -17 -6 Q-14 -20 0 -15 Q10 -24 21 -10 Q36 -10 31 8Z" fill="#ffffff"/>'}
  function palm(x,y,s){
    return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-2 0 Q2 -25 0 -50 L4 -50 Q6 -25 3 0Z" fill="'+AC.brown+'"/>'+
      '<path d="M2 -50 Q-18 -62 -30 -48 Q-14 -56 2 -50Z M2 -50 Q22 -62 34 -48 Q18 -56 2 -50Z M2 -50 Q-8 -70 -22 -72 Q-6 -66 2 -50Z M2 -50 Q12 -70 26 -72 Q10 -66 2 -50Z M2 -50 Q0 -70 2 -80 Q6 -66 2 -50Z" fill="'+AC.green+'"/></g>';
  }
  function mosque(x,y,s){
    return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-34" y="-34" width="68" height="34" fill="'+AC.cream+'"/><path d="M-26 -34 Q0 -70 26 -34Z" fill="'+AC.green+'"/>'+
      '<rect x="-7" y="-16" width="14" height="16" rx="7" fill="'+AC.sand2+'"/><rect x="40" y="-62" width="9" height="62" fill="'+AC.cream+'"/><path d="M38 -62 L44.5 -78 L51 -62Z" fill="'+AC.green+'"/><circle cx="44.5" cy="-82" r="3" fill="'+AC.gold+'"/></g>';
  }
  function camel(x,y,s){
    return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-30" y="-26" width="7" height="26" fill="#7a4e29"/><rect x="-18" y="-26" width="7" height="26" fill="#8b5a30"/>'+
      '<rect x="14" y="-26" width="7" height="26" fill="#7a4e29"/><rect x="26" y="-26" width="7" height="26" fill="#8b5a30"/>'+
      '<ellipse cx="0" cy="-34" rx="40" ry="16" fill="#b98550"/><ellipse cx="-6" cy="-52" rx="11" ry="12" fill="#b98550"/>'+
      '<path d="M26 -38 Q50 -48 46 -76 L56 -78 Q60 -44 36 -24Z" fill="#b98550"/><ellipse cx="58" cy="-80" rx="12" ry="6" fill="#b98550"/><circle cx="62" cy="-82" r="1.6" fill="'+AC.ink+'"/>'+
      '<path d="M-40 -38 Q-52 -30 -50 -14" stroke="#b98550" stroke-width="4" fill="none" stroke-linecap="round"/>'+
      '<path d="M-20 -48 Q-6 -64 11 -46 L13 -40 Q-6 -34 -22 -40Z" fill="'+AC.orange+'"/><path d="M-19 -44 Q-6 -57 12 -43" stroke="'+AC.gold+'" stroke-width="2.5" fill="none"/></g>';
  }
  function kaaba(x,y,s){
    return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-40" y="-60" width="70" height="70" fill="#25252b"/><path d="M30 -60 L50 -52 L50 18 L30 10Z" fill="#35353d"/>'+
      '<rect x="-40" y="-40" width="70" height="8" fill="'+AC.gold+'"/><path d="M30 -40 L50 -33 L50 -26 L30 -32Z" fill="#b8881c"/><rect x="-14" y="-6" width="14" height="16" rx="2" fill="'+AC.gold+'"/></g>';
  }
  function sunAt(x,y){
    var r='';
    for(var k=0;k<10;k++){var a=k*Math.PI/5;r+='<line x1="'+(x+Math.cos(a)*20).toFixed(1)+'" y1="'+(y+Math.sin(a)*20).toFixed(1)+'" x2="'+(x+Math.cos(a)*29).toFixed(1)+'" y2="'+(y+Math.sin(a)*29).toFixed(1)+'" stroke="#f0b429" stroke-width="3.5" stroke-linecap="round"/>'}
    return r+'<circle cx="'+x+'" cy="'+y+'" r="15" fill="#f6c431"/>';
  }
  function stars(list){var s='';list.forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.8" fill="'+AC.cream+'" stroke="none"/>'});return s}
  var STARS=[[30,20],[70,40],[120,15],[170,30],[230,18],[280,42],[300,12],[200,50],[90,12],[260,70],[45,75],[150,60],[20,50],[310,80]];
  var ART={
    cover:function(){
      return A('<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(262,36)+cloud(120,40,.9)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+
        mosque(78,152,1.1)+palm(150,154,.9)+palm(18,156,.8)+palm(296,156,.9)+camel(220,176,.8),"Madinah in the morning, with a mosque, palm trees and a camel");
    },
    aqaba:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<circle cx="258" cy="34" r="16" fill="'+AC.gold+'"/><circle cx="265" cy="30" r="14" fill="'+AC.night+'"/>';
      s+='<path d="M0 120 Q60 80 120 110 T240 100 T320 115 L320 190 L0 190Z" fill="#141b30"/><path d="M0 150 Q80 125 160 145 T320 140 L320 190 L0 190Z" fill="#0d1224"/>';
      s+='<circle cx="160" cy="150" r="30" fill="'+AC.gold+'" opacity=".22"/><circle cx="160" cy="150" r="14" fill="'+AC.gold+'" opacity=".45"/><circle cx="160" cy="150" r="4.5" fill="'+AC.cream+'"/>';
      [[30,176],[55,168],[80,174],[105,163],[128,170],[190,163],[212,171],[236,164],[262,174],[288,168],[40,156],[292,154],[72,150],[250,152],[146,176],[176,178]].forEach(function(p){
        s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#ffd76a" opacity=".28"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.4" fill="#ffd76a" stroke="none"/>';
      });
      return A(s,"A night valley under the stars, with many small lamps gathering around one glowing light");
    },
    learn:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(276,34)+cloud(110,30,.9)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(66,152,1.1)+palm(300,156,.9)+palm(150,156,.7);
      [[200,104,200,70],[188,106,170,78],[212,106,230,78],[178,112,150,96],[222,112,250,96]].forEach(function(r){s+='<line x1="'+r[0]+'" y1="'+r[1]+'" x2="'+r[2]+'" y2="'+r[3]+'" stroke="'+AC.gold+'" stroke-width="3" stroke-linecap="round"/>'});
      s+='<path d="M178 160 L200 180 L222 160" stroke="'+AC.brown+'" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      s+='<path d="M166 124 L200 114 L200 150 L166 160Z" fill="'+AC.cream+'" stroke="'+AC.ink+'" stroke-width="2"/><path d="M234 124 L200 114 L200 150 L234 160Z" fill="'+AC.cream+'" stroke="'+AC.ink+'" stroke-width="2"/>';
      [[172,130,194,123],[172,138,194,131],[172,146,194,139],[206,123,228,130],[206,131,228,138],[206,139,228,146]].forEach(function(l){s+='<line x1="'+l[0]+'" y1="'+l[1]+'" x2="'+l[2]+'" y2="'+l[3]+'" stroke="'+AC.teal+'" stroke-width="2" stroke-linecap="round"/>'});
      return A(s,"An open Qur'an on a stand with golden light rising from it, in front of a mosque and palm trees");
    },
    makkah:function(){
      return A('<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(40,34)+cloud(220,38,.9)+'<path d="M0 130 Q40 80 90 120 T180 118 L180 190 L0 190Z" fill="'+AC.sand2+'"/><path d="M140 125 Q210 70 260 112 T320 108 L320 190 L140 190Z" fill="'+AC.sand2+'"/>'+
        '<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+kaaba(150,158,1.15)+'<path d="M248 168 L270 160 L270 178 L248 186Z" fill="'+AC.cream+'" stroke="'+AC.ink+'" stroke-width="1.5"/><path d="M292 168 L270 160 L270 178 L292 186Z" fill="'+AC.cream+'" stroke="'+AC.ink+'" stroke-width="1.5"/>',
        "The Ka'bah in Makkah between sandy hills, with an open book in front");
    },
    yemen:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,32)+cloud(200,30,.9)+'<path d="M0 110 L50 50 L100 110Z" fill="#c8793a"/><path d="M70 110 L135 40 L200 110Z" fill="#b8682e"/><path d="M170 110 L240 56 L320 110Z" fill="#c8793a"/><path d="M135 40 L150 62 L128 54Z" fill="#fff6e0" opacity=".8"/>';
      s+='<rect y="108" width="320" height="82" fill="'+AC.sand+'"/><path d="M0 190 Q120 140 320 150 L320 190Z" fill="'+AC.sand2+'"/>';
      [[30,176],[46,171],[64,176],[80,171],[98,176],[114,171],[132,176],[148,171]].forEach(function(p){s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="3" ry="5" fill="'+AC.brown+'" opacity=".55"/>'});
      s+=camel(230,166,.95)+'<path d="M290 96 Q285 106 290 111 Q295 106 290 96Z" fill="#4aa3d8"/>';
      return A(s,"A camel on a desert road toward the mountains of Yemen, with a line of footprints beside the road");
    },
    home:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(40,156,.8)+palm(292,156,.8);
      s+='<rect x="104" y="92" width="112" height="62" fill="'+AC.sand2+'" stroke="'+AC.brown+'" stroke-width="2"/><rect x="100" y="86" width="120" height="9" fill="'+AC.brown+'"/><path d="M148 154 L148 122 Q160 108 172 122 L172 154Z" fill="'+AC.brown+'"/><rect x="118" y="106" width="16" height="16" rx="3" fill="'+AC.gold+'"/><rect x="186" y="106" width="16" height="16" rx="3" fill="'+AC.gold+'"/>';
      s+='<path d="M160 52 L163 60 L172 61 L165 67 L167 76 L160 71 L153 76 L155 67 L148 61 L157 60Z" fill="'+AC.gold+'"/>';
      s+='<path d="M238 158 L286 152 L290 166 L242 172Z" fill="'+AC.orange+'"/><path d="M242 164 L288 158" stroke="'+AC.gold+'" stroke-width="3"/><path d="M246 170 L290 164" stroke="'+AC.gold+'" stroke-width="3"/>';
      s+='<path d="M48 158 Q56 138 76 138 Q96 138 100 158Z" fill="'+AC.cream+'" stroke="'+AC.ink+'" stroke-width="2"/><ellipse cx="76" cy="140" rx="17" ry="5" fill="'+AC.ink+'" opacity=".7"/>';
      return A(s,"A small house at sunset, a folded saddle-cloth on the ground and an empty bag");
    },
    sham:function(){
      var s='<rect width="320" height="190" fill="'+AC.sand+'"/><rect width="70" height="190" fill="#9fd0e6"/><path d="M70 0 Q86 60 74 120 Q80 160 70 190" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>';
      s+='<ellipse cx="190" cy="60" rx="46" ry="26" fill="'+AC.green+'" opacity=".35"/><ellipse cx="130" cy="130" rx="40" ry="22" fill="'+AC.green+'" opacity=".3"/>';
      s+='<path d="M205 178 Q222 112 172 42" stroke="'+AC.ink+'" stroke-width="2.5" fill="none" stroke-dasharray="3 5"/><path d="M172 42 Q196 52 206 82" stroke="'+AC.teal+'" stroke-width="3" fill="none"/><path d="M172 42 Q122 66 124 118" stroke="'+AC.orange+'" stroke-width="3" fill="none"/>';
      [[205,180,AC.brown],[172,40,AC.green],[206,84,AC.teal],[124,120,AC.orange]].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="7" fill="'+c[2]+'" stroke="#fff" stroke-width="2.5"/>'});
      function lab(t,x,y,an){return '<text x="'+x+'" y="'+y+'" text-anchor="'+an+'" font-size="10.5" font-weight="700" font-family="Nunito,system-ui,sans-serif" fill="'+AC.ink+'" stroke="#fff" stroke-width="3" paint-order="stroke">'+t+'</text>'}
      s+=lab('Madinah',214,184,'start')+lab('Homs',162,30,'end')+lab('Ubada',162,42,'end')+lab('Damascus',216,80,'start')+lab('Abu al-Darda',216,92,'start')+lab('Palestine',114,124,'end')+lab("Mu'adh",114,136,'end');
      return A(s,"A map of Sham: three routes leaving Homs, one to Damascus and one to Palestine");
    },
    pit:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<circle cx="52" cy="34" r="15" fill="'+AC.gold+'"/><circle cx="58" cy="30" r="13" fill="'+AC.night+'"/>';
      s+='<rect y="140" width="320" height="50" fill="#0d1224"/>';
      [[14,84,64],[120,76,70],[240,88,62]].forEach(function(h){
        s+='<rect x="'+h[0]+'" y="'+h[1]+'" width="'+h[2]+'" height="'+(142-h[1])+'" fill="'+AC.sand2+'"/><rect x="'+(h[0]-4)+'" y="'+(h[1]-7)+'" width="'+(h[2]+8)+'" height="9" fill="'+AC.brown+'"/>'+
          '<path d="M'+(h[0]+h[2]/2-8)+' 142 L'+(h[0]+h[2]/2-8)+' 120 Q'+(h[0]+h[2]/2)+' 108 '+(h[0]+h[2]/2+8)+' 120 L'+(h[0]+h[2]/2+8)+' 142Z" fill="#26335a"/>'+
          '<rect x="'+(h[0]+8)+'" y="'+(h[1]+12)+'" width="10" height="10" rx="2" fill="'+AC.gold+'"/>';
      });
      s+='<ellipse cx="170" cy="166" rx="54" ry="17" fill="#6b4a2c"/><ellipse cx="170" cy="168" rx="42" ry="11" fill="#150f0a"/>';
      s+='<path d="M120 164 Q96 150 82 164 Q72 178 96 180" stroke="'+AC.orange+'" stroke-width="4" fill="none" stroke-linecap="round"/>';
      s+='<rect x="238" y="154" width="22" height="22" rx="7" fill="#9fd0e6"/><rect x="244" y="144" width="10" height="12" fill="#9fd0e6"/><circle cx="249" cy="141" r="5" fill="'+AC.gold+'"/>';
      s+='<path d="M268 160 L304 156 L308 172 L272 178Z" fill="'+AC.orange+'"/><path d="M272 168 L306 164" stroke="'+AC.gold+'" stroke-width="3" fill="none"/>';
      s+='<path d="M20 184 L74 178 L75 182 L21 188Z" fill="#cfd6dc"/><rect x="74" y="174" width="6" height="16" rx="2" fill="'+AC.gold+'"/>';
      return A(s,"A moonlit lane of mud-brick houses in Banu Salamah with a dark pit, a coil of rope, a bottle of perfume, a silk cloth and a sword on the ground");
    },
    halaqa:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="124" width="320" height="66" fill="'+AC.sand+'"/>';
      [30,130,230].forEach(function(x){s+='<path d="M'+x+' 124 L'+x+' 62 Q'+(x+30)+' 20 '+(x+60)+' 62 L'+(x+60)+' 124Z" fill="'+AC.cream+'"/><path d="M'+(x+10)+' 124 L'+(x+10)+' 66 Q'+(x+30)+' 38 '+(x+50)+' 66 L'+(x+50)+' 124Z" fill="#e8d3a2"/>'});
      s+='<line x1="160" y1="0" x2="160" y2="38" stroke="'+AC.ink+'" stroke-width="2"/><circle cx="160" cy="46" r="26" fill="'+AC.gold+'" opacity=".25"/><path d="M148 40 L172 40 L168 58 Q160 64 152 58Z" fill="'+AC.gold+'"/>';
      s+='<ellipse cx="160" cy="160" rx="104" ry="24" fill="'+AC.orange+'"/><ellipse cx="160" cy="160" rx="88" ry="17" fill="'+AC.cream+'"/>';
      for(var k=0;k<10;k++){var a=k*Math.PI/5;s+='<circle cx="'+(160+Math.cos(a)*96).toFixed(1)+'" cy="'+(160+Math.sin(a)*21).toFixed(1)+'" r="7" fill="'+AC.teal+'"/>'}
      s+='<path d="M140 156 L160 150 L160 170 L140 176Z" fill="#fff" /><path d="M180 156 L160 150 L160 170 L180 176Z" fill="#fff"/>';
      return A(s,"Inside a mosque: a lamp glowing over a ring of cushions around an open Qur'an");
    },
    night:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<circle cx="160" cy="34" r="13" fill="'+AC.gold+'"/><circle cx="166" cy="30" r="11.5" fill="'+AC.night+'"/>';
      s+='<rect y="160" width="320" height="30" fill="#0d1224"/><g transform="scale(-1 1) translate(-320 0)">'+palm(40,164,.8)+'</g>'+palm(284,164,.8);
      s+='<path d="M108 176 L108 92 Q160 22 212 92 L212 176Z" fill="'+AC.cream+'"/><path d="M124 176 L124 96 Q160 44 196 96 L196 176Z" fill="#26335a"/><path d="M160 108 L163 117 L172 118 L165 124 L167 133 L160 128 L153 133 L155 124 L148 118 L157 117Z" fill="'+AC.gold+'" opacity=".85"/>';
      s+='<line x1="160" y1="60" x2="160" y2="86" stroke="'+AC.gold+'" stroke-width="2"/><circle cx="160" cy="90" r="4" fill="'+AC.gold+'"/>';
      return A(s,"A glowing prayer niche under a crescent moon and stars at night");
    },
    ub_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(58,36)+cloud(214,40,.9)+'<rect y="148" width="320" height="42" fill="'+AC.sand+'"/>'+palm(24,152,.85)+palm(298,154,.9);
      s+='<rect x="114" y="104" width="100" height="56" rx="4" fill="'+AC.brown+'"/><path d="M114 104 Q164 70 214 104Z" fill="#a0693a"/><rect x="114" y="100" width="100" height="8" fill="'+AC.gold+'"/>';
      s+='<rect x="136" y="104" width="8" height="56" fill="'+AC.gold+'"/><rect x="184" y="104" width="8" height="56" fill="'+AC.gold+'"/><circle cx="164" cy="128" r="7" fill="'+AC.gold+'"/><rect x="162" y="128" width="4" height="10" fill="'+AC.ink+'"/>';
      s+='<circle cx="246" cy="152" r="8" fill="none" stroke="'+AC.gold+'" stroke-width="4"/><path d="M254 152 L278 152 M270 152 L270 160 M276 152 L276 158" stroke="'+AC.gold+'" stroke-width="4" stroke-linecap="round"/>';
      return A(s,"A wooden chest with gold bands and a golden key beside it, under palm trees");
    },
    ub_house:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(278,40)+'<path d="M0 132 Q50 96 100 126 T200 118 T320 124 L320 190 L0 190Z" fill="#c9a36a"/><rect y="156" width="320" height="34" fill="'+AC.sand+'"/>';
      s+=kaaba(262,156,.5);
      s+='<rect x="52" y="88" width="120" height="70" fill="'+AC.cream+'"/><rect x="46" y="82" width="132" height="10" fill="'+AC.sand2+'"/><rect x="66" y="104" width="20" height="18" fill="'+AC.sand2+'"/><rect x="140" y="104" width="20" height="18" fill="'+AC.sand2+'"/>';
      s+='<path d="M100 158 L100 116 Q112 104 124 116 L124 158Z" fill="#5a3a20"/><circle cx="112" cy="138" r="13" fill="'+AC.gold+'" opacity=".35"/><circle cx="112" cy="138" r="5" fill="'+AC.gold+'"/>';
      return A(s,"A house in Makkah with its door open and a lamp glowing inside, and the Ka'bah in the distance");
    },
    ub_makkah:function(){
      var s='<rect width="320" height="190" fill="#b9c2cc"/>'+cloud(70,36,1.1).replace('#ffffff','#8f9aa6')+cloud(190,28,1.2).replace('#ffffff','#7f8a96')+cloud(280,48,.9).replace('#ffffff','#8f9aa6');
      s+='<path d="M0 150 L40 96 L78 132 L118 88 L150 140 L0 160Z" fill="#8a7764"/><path d="M170 140 L206 90 L240 124 L276 84 L320 132 L320 160 L160 160Z" fill="#7a6858"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+=kaaba(162,158,.8);
      return A(s,"Rocky hills around the Ka'bah under a heavy grey sky");
    },
    ub_badr:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(160,120)+'<path d="M0 128 Q80 108 160 126 T320 120 L320 190 L0 190Z" fill="'+AC.sand2+'"/><path d="M0 150 Q100 136 200 150 T320 146 L320 190 L0 190Z" fill="'+AC.sand+'"/>';
      [[70,160],[160,170],[250,160]].forEach(function(w){s+='<ellipse cx="'+w[0]+'" cy="'+w[1]+'" rx="24" ry="8" fill="#8f7a62"/><ellipse cx="'+w[0]+'" cy="'+(w[1]-2)+'" rx="15" ry="4.5" fill="#3a4a5c"/>'});
      s+=palm(20,150,.8)+palm(300,148,.75);
      return A(s,"Wells in the desert at Badr, at dawn");
    },
    ub_uhud:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(70,34,.9)+'<path d="M0 140 Q40 96 90 90 Q140 50 190 70 Q240 56 280 92 Q306 106 320 120 L320 160 L0 160Z" fill="#b5634a"/><path d="M60 110 Q110 80 150 92 M200 80 Q240 76 270 98" stroke="#8c4733" stroke-width="3" fill="none"/>';
      s+='<rect y="150" width="320" height="40" fill="'+AC.sand+'"/><path d="M110 176 L130 158 L214 158 L196 176Z" fill="'+AC.cream+'"/>';
      s+='<circle cx="148" cy="167" r="7" fill="none" stroke="#7c8794" stroke-width="3.5"/><circle cx="176" cy="167" r="7" fill="none" stroke="#7c8794" stroke-width="3.5"/>';
      return A(s,"Mount Uhud, and two small metal rings lying on a cloth");
    },
    ub_dates:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="132" width="320" height="58" fill="'+AC.sand+'"/>';
      s+='<path d="M70 168 Q60 112 98 96 L130 92 Q164 104 154 168Z" fill="#8b5a30"/><path d="M96 98 Q112 84 132 94" stroke="#5a3a20" stroke-width="4" fill="none"/>';
      [[150,170],[164,174],[140,176]].forEach(function(d){s+='<ellipse cx="'+d[0]+'" cy="'+d[1]+'" rx="7" ry="4.5" fill="#6b3418"/>'});
      s+='<path d="M186 172 L200 158 L246 158 L234 172Z" fill="'+AC.cream+'"/><ellipse cx="216" cy="164" rx="8" ry="5" fill="#6b3418"/>';
      s+='<path d="M264 142 L292 142 L288 172 L268 172Z" fill="'+AC.cream+'"/><ellipse cx="278" cy="144" rx="12" ry="3" fill="#8fc6e0"/>';
      return A(s,"A leather bag of dates, a single date on a cloth and a cup of water");
    },
    ub_judge:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(250,46)+'<path d="M150 150 Q220 120 320 118 L320 150Z" fill="#c9a36a"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<path d="M120 190 Q170 168 230 152 L320 136 L320 142 L236 158 Q182 172 150 190Z" fill="'+AC.sand2+'"/>';
      s+=mosque(70,152,1.05)+palm(170,154,.8)+palm(14,156,.75);
      return A(s,"The mosque in Madinah in the afternoon, with a road leading away to far hills");
    },
    ub_saqifa:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(276,34)+cloud(90,30,.8)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(28,154,.9)+palm(296,154,.85);
      s+='<rect x="96" y="96" width="8" height="58" fill="'+AC.brown+'"/><rect x="216" y="96" width="8" height="58" fill="'+AC.brown+'"/><rect x="156" y="96" width="8" height="58" fill="'+AC.brown+'"/>';
      s+='<path d="M80 98 L240 98 L230 82 L90 82Z" fill="'+AC.green+'"/>';
      for(var k=0;k<9;k++){s+='<path d="M'+(92+k*17)+' 84 L'+(86+k*17)+' 104" stroke="#246f43" stroke-width="3" stroke-linecap="round"/>'}
      s+='<rect x="104" y="140" width="112" height="14" rx="3" fill="'+AC.cream+'"/>';
      return A(s,"A shady shelter with a roof of palm leaves on wooden posts, among palm trees");
    },
    ub_sham:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(250,32,.9)+'<path d="M0 120 Q60 80 130 110 T260 96 T320 104 L320 190 L0 190Z" fill="#7fb36a"/><path d="M0 150 Q90 124 180 146 T320 140 L320 190 L0 190Z" fill="#5f9b4f"/>';
      s+='<path d="M20 190 Q90 160 150 168 T280 140 L300 140 Q230 164 160 178 T48 190Z" fill="#6fb3d6"/>';
      [[178,100],[204,92],[230,98]].forEach(function(b){s+='<rect x="'+b[0]+'" y="'+(b[1]-34)+'" width="3" height="36" fill="'+AC.brown+'"/><path d="M'+(b[0]+3)+' '+(b[1]-34)+' L'+(b[0]+24)+' '+(b[1]-28)+' L'+(b[0]+3)+' '+(b[1]-20)+'Z" fill="'+AC.orange+'"/>'});
      return A(s,"Green hills and a winding river in Sham, with banners on a hilltop");
    },
    ub_letter:function(){
      var s='<rect width="320" height="190" fill="#3a2f45"/><rect y="132" width="320" height="58" fill="#7a5032"/>';
      s+='<circle cx="232" cy="104" r="40" fill="#f6c431" opacity=".3"/><circle cx="232" cy="106" r="22" fill="#f6c431" opacity=".35"/><path d="M212 130 Q232 116 252 130 Q246 140 218 140Z" fill="'+AC.sand2+'"/><path d="M232 118 Q226 104 232 92 Q238 104 232 118Z" fill="#f6c431"/>';
      s+='<rect x="74" y="140" width="110" height="26" rx="13" fill="'+AC.cream+'"/><ellipse cx="74" cy="153" rx="7" ry="13" fill="#efe2bf"/><circle cx="130" cy="153" r="7" fill="#b03a2e"/><path d="M130 160 L126 172 M130 160 L134 172" stroke="#b03a2e" stroke-width="2.5"/>';
      return A(s,"A rolled letter with a red seal beside an oil lamp at night");
    },
    ub_tents:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(70,110)+'<rect y="118" width="320" height="72" fill="'+AC.sand2+'"/>';
      [[160,118,.8],[220,122,.9],[280,116,.75]].forEach(function(t){s+='<path transform="translate('+t[0]+' '+t[1]+') scale('+t[2]+')" d="M-34 0 L0 -40 L34 0Z" fill="#f2e6c8"/><path transform="translate('+t[0]+' '+t[1]+') scale('+t[2]+')" d="M-6 0 L0 -12 L6 0Z" fill="#8b5a30"/>'});
      s+='<path d="M40 182 L70 150 L150 150 L126 182Z" fill="'+AC.cream+'"/><path d="M60 166 L118 166 M64 172 L110 172 M56 160 L124 160" stroke="#9a8a6a" stroke-width="2"/>';
      s+='<rect x="162" y="160" width="18" height="18" rx="4" fill="#3a3340"/><path d="M178 158 L206 128" stroke="'+AC.brown+'" stroke-width="4" stroke-linecap="round"/>';
      return A(s,"An army camp of tents at sunset, with paper, an inkpot and a reed pen");
    },
    ub_dusk:function(){
      var s='<rect width="320" height="190" fill="#3b4a70"/>'+stars(STARS)+'<circle cx="250" cy="40" r="14" fill="'+AC.gold+'"/><circle cx="256" cy="36" r="12" fill="#3b4a70"/><rect y="136" width="320" height="54" fill="#6b5a48"/>';
      [[70,140,1],[150,138,.85],[230,142,.95]].forEach(function(t,i){s+='<path transform="translate('+t[0]+' '+t[1]+') scale('+t[2]+')" d="M-36 0 L0 -44 L36 0Z" fill="#d8ccb0"/><path transform="translate('+t[0]+' '+t[1]+') scale('+t[2]+')" d="M-7 0 L0 -14 L7 0Z" fill="'+(i===1?AC.gold:'#5a4a3a')+'"/>'});
      return A(s,"Quiet tents of a camp at dusk under a crescent moon, with a lamp glowing in one tent");
    },
    zh_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(160,64)+'<path d="M0 140 Q60 112 120 132 T240 122 T320 130 L320 190 L0 190Z" fill="#c9a36a"/><rect y="156" width="320" height="34" fill="'+AC.sand+'"/>';
      s+=kaaba(170,162,.75)+palm(40,160,.85)+palm(292,160,.8);
      return A(s,"The Ka'bah in Makkah at sunrise, between palm trees");
    },
    zh_market:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(276,34)+'<rect y="140" width="320" height="50" fill="'+AC.sand+'"/>';
      [[20,'#e8922a'],[120,'#1d9a93'],[220,'#b03a2e']].forEach(function(t){s+='<rect x="'+(t[0]+8)+'" y="98" width="6" height="56" fill="'+AC.brown+'"/><rect x="'+(t[0]+80)+'" y="98" width="6" height="56" fill="'+AC.brown+'"/><path d="M'+t[0]+' 100 L'+(t[0]+94)+' 100 L'+(t[0]+84)+' 82 L'+(t[0]+10)+' 82Z" fill="'+t[1]+'"/><rect x="'+(t[0]+12)+'" y="132" width="72" height="22" fill="'+AC.cream+'"/>'});
      s+='<ellipse cx="46" cy="128" rx="10" ry="8" fill="#b98550"/><ellipse cx="66" cy="128" rx="10" ry="8" fill="#b98550"/><rect x="138" y="118" width="18" height="14" fill="#6fb3d6"/><rect x="160" y="118" width="18" height="14" fill="#e0b84a"/><circle cx="252" cy="124" r="8" fill="#6b3418"/><circle cx="272" cy="124" r="8" fill="#e8922a"/>';
      return A(s,"Market stalls at Ukaz with coloured awnings, pots, cloth and fruit");
    },
    zh_gift:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(250,34,.9)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<rect x="70" y="84" width="150" height="72" fill="'+AC.cream+'"/><rect x="64" y="78" width="162" height="10" fill="'+AC.sand2+'"/><path d="M130 156 L130 116 Q145 102 160 116 L160 156Z" fill="#5a3a20"/><rect x="88" y="102" width="22" height="18" fill="'+AC.sand2+'"/><rect x="182" y="102" width="22" height="18" fill="'+AC.sand2+'"/>';
      s+='<rect x="236" y="136" width="34" height="22" rx="3" fill="#b03a2e"/><rect x="246" y="122" width="34" height="22" rx="3" fill="#1d9a93"/><rect x="226" y="150" width="34" height="14" rx="3" fill="#e0b84a"/>'+palm(30,154,.85);
      return A(s,"A merchant's house in Makkah with bundles of coloured cloth beside it");
    },
    zh_sun:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(160,132)+'<rect y="132" width="320" height="58" fill="'+AC.sand2+'"/><path d="M0 150 Q80 138 160 150 T320 146 L320 190 L0 190Z" fill="'+AC.sand+'"/>';
      s+='<path d="M60 186 Q120 160 150 152" stroke="#b9975c" stroke-width="3" fill="none" stroke-dasharray="6 8"/>';
      return A(s,"The sun rising over the empty desert, with a faint path in the sand");
    },
    zh_kaaba:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+cloud(230,34,.8)+'<rect y="136" width="320" height="54" fill="#efe6d2"/>';
      s+='<ellipse cx="160" cy="160" rx="130" ry="22" fill="none" stroke="#d9c79f" stroke-width="3" stroke-dasharray="8 8"/>'+kaaba(166,166,.85);
      return A(s,"The Ka'bah with a dotted circle around it, where people walk in tawaf");
    },
    zh_purse:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(262,40)+'<rect y="138" width="320" height="52" fill="'+AC.sand+'"/>';
      s+='<path d="M60 160 Q56 128 90 120 L118 120 Q152 128 148 160Z" fill="#8b5a30"/><path d="M84 122 Q104 108 124 122" stroke="#5a3a20" stroke-width="4" fill="none"/>';
      [[150,170],[164,172],[178,168],[160,160]].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="6" fill="#e0b84a"/>'});
      s+='<path d="M196 168 Q206 130 236 126 Q268 130 276 168Z" fill="#c0392b"/><path d="M206 140 L266 140" stroke="#e0b84a" stroke-width="4"/>';
      return A(s,"A leather purse with gold coins beside a red camel saddle");
    },
    zh_choice:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(276,34)+'<path d="M0 120 Q60 96 120 112 L120 140 L0 140Z" fill="#c9a36a"/><rect y="138" width="320" height="52" fill="'+AC.sand+'"/>';
      s+='<path d="M140 190 L150 160 Q120 140 40 128 L46 122 Q130 132 160 154 Q200 140 236 126 L244 132 Q210 146 170 160 L180 190Z" fill="'+AC.sand2+'"/>';
      s+='<rect x="232" y="96" width="60" height="36" fill="'+AC.cream+'"/><rect x="228" y="92" width="68" height="6" fill="'+AC.sand2+'"/><rect x="256" y="112" width="12" height="20" fill="#5a3a20"/>';
      return A(s,"A path that splits in two: one way to far hills, one way to a house in Makkah");
    },
    zh_hijr:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,34)+'<rect y="140" width="320" height="50" fill="#efe6d2"/>';
      s+=kaaba(120,156,.9)+'<path d="M176 150 Q240 106 290 150" fill="none" stroke="'+AC.cream+'" stroke-width="12"/><path d="M176 150 Q240 106 290 150" fill="none" stroke="'+AC.sand2+'" stroke-width="4"/>';
      return A(s,"The Ka'bah with the low curved wall of the Hijr beside it");
    },
    zh_dawn:function(){
      var s='<rect width="320" height="190" fill="#f3c98f"/>'+sunAt(160,120)+'<path d="M0 126 L50 84 L96 116 L150 76 L200 112 L250 80 L320 118 L320 190 L0 190Z" fill="#9b7b5e"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      [[120,40],[150,30],[190,40],[100,70],[220,64]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.4" fill="#fff6e0" stroke="none"/>'});
      return A(s,"Dawn breaking over the hills of Makkah");
    },
    zh_door:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(276,34)+'<rect y="152" width="320" height="38" fill="'+AC.sand+'"/>'+palm(30,156,.9)+palm(298,156,.85);
      s+='<rect x="90" y="56" width="140" height="100" fill="'+AC.cream+'"/><rect x="84" y="50" width="152" height="10" fill="'+AC.sand2+'"/>';
      s+='<path d="M140 156 L140 92 Q160 74 180 92 L180 156Z" fill="#f6c431" opacity=".55"/><path d="M180 156 L180 92 L196 98 L196 160Z" fill="#8b5a30"/>';
      return A(s,"A house in Madinah with its wooden door swung open to the light");
    },
    zh_banner:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(70,36,.9)+'<rect y="142" width="320" height="48" fill="'+AC.sand+'"/>';
      [[200,144,.8],[250,146,.9],[296,142,.75]].forEach(function(t){s+='<path transform="translate('+t[0]+' '+t[1]+') scale('+t[2]+')" d="M-30 0 L0 -36 L30 0Z" fill="#f2e6c8"/>'});
      s+='<rect x="96" y="40" width="5" height="122" fill="'+AC.brown+'"/><path d="M101 44 Q130 36 150 48 Q132 62 101 70Z" fill="#ffffff"/>';
      return A(s,"A white banner on a tall pole beside the tents of an army camp");
    },
    zh_maan:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="132" width="320" height="58" fill="#3a3329"/>';
      [[60,136,.9],[150,134,.8],[250,138,.95]].forEach(function(t){s+='<path transform="translate('+t[0]+' '+t[1]+') scale('+t[2]+')" d="M-34 0 L0 -40 L34 0Z" fill="#cfc2a4"/>'});
      [[104,168],[204,170]].forEach(function(f){s+='<circle cx="'+f[0]+'" cy="'+(f[1]-6)+'" r="16" fill="#f6c431" opacity=".25"/><path d="M'+(f[0]-8)+' '+f[1]+' Q'+f[0]+' '+(f[1]-22)+' '+(f[0]+8)+' '+f[1]+'Z" fill="#f2a549"/>'});
      return A(s,"Tents at night at Ma'an, with two small campfires");
    },
    zh_mutah:function(){
      var s='<rect width="320" height="190" fill="#e9d2b0"/>'+cloud(250,40,.9)+'<path d="M0 130 Q70 96 140 120 T280 104 L320 110 L320 190 L0 190Z" fill="#b59a72"/><rect y="156" width="320" height="34" fill="'+AC.sand2+'"/>';
      s+='<rect x="168" y="44" width="5" height="80" fill="'+AC.brown+'"/><path d="M173 48 Q202 40 222 52 Q204 66 173 74Z" fill="#ffffff"/>';
      return A(s,"A white banner standing on a hill above the plain of Mu'ta");
    },
    zh_home:function(){
      var s='<rect width="320" height="190" fill="#e7b98a"/>'+'<rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>'+palm(40,154,.85);
      s+='<rect x="100" y="78" width="130" height="76" fill="'+AC.cream+'"/><rect x="94" y="72" width="142" height="10" fill="'+AC.sand2+'"/><rect x="152" y="110" width="26" height="44" fill="#5a3a20"/>';
      s+='<rect x="114" y="98" width="24" height="18" fill="#f6c431"/><rect x="192" y="98" width="24" height="18" fill="#8a6a4a"/>';
      return A(s,"A quiet house at dusk, with a lamp lit in one window");
    },
    pr_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(60,44)+'<rect y="140" width="320" height="50" fill="'+AC.sand+'"/>'+palm(250,144,.85)+palm(290,146,.7)+mosque(170,144,1)+palm(40,146,.7);
      return A(s,"The Prophet's mosque in Madinah among palm trees");
    },
    ar_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(26,150,.85)+palm(298,152,.8);
      s+='<path d="M90 160 Q84 118 120 108 L150 108 Q186 118 180 160Z" fill="#8b5a30"/><path d="M114 110 Q136 94 156 110" stroke="#5a3a20" stroke-width="4" fill="none"/>';
      [[196,160],[214,164],[232,158],[206,150],[224,148],[248,164]].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="8" fill="#e0b84a"/>'});
      return A(s,"A leather bag and a pile of gold coins on the sand, between palm trees");
    },
    ar_sea:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+cloud(220,34,.9)+'<rect y="110" width="320" height="80" fill="#4f9ec4"/><path d="M0 124 Q20 118 40 124 T80 124 T120 124 T160 124 T200 124 T240 124 T280 124 T320 124" stroke="#d6eef8" stroke-width="3" fill="none"/>';
      s+='<path d="M120 140 L220 140 L204 160 L136 160Z" fill="#8b5a30"/><rect x="168" y="80" width="4" height="60" fill="#5a3a20"/><path d="M172 84 L206 132 L172 132Z" fill="'+AC.cream+'"/>';
      return A(s,"A small wooden sailing boat on the Red Sea");
    },
    ar_market:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(282,34)+'<rect y="142" width="320" height="48" fill="'+AC.sand+'"/>'+palm(26,146,.8);
      [[70,'#2f8f57'],[170,'#e8922a']].forEach(function(t){s+='<rect x="'+(t[0]+6)+'" y="100" width="6" height="52" fill="'+AC.brown+'"/><rect x="'+(t[0]+82)+'" y="100" width="6" height="52" fill="'+AC.brown+'"/><path d="M'+t[0]+' 102 L'+(t[0]+94)+' 102 L'+(t[0]+84)+' 84 L'+(t[0]+10)+' 84Z" fill="'+t[1]+'"/><rect x="'+(t[0]+10)+'" y="132" width="74" height="20" fill="'+AC.cream+'"/>'});
      s+='<rect x="86" y="118" width="16" height="14" fill="#e0b84a"/><rect x="106" y="118" width="16" height="14" fill="#c0392b"/><circle cx="196" cy="126" r="7" fill="#6b3418"/><circle cx="214" cy="126" r="7" fill="#e8922a"/><circle cx="232" cy="126" r="7" fill="#2f8f57"/>';
      return A(s,"A market in Madinah, with two stalls of cloth and fruit under a palm tree");
    },
    ar_feast:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="130" width="320" height="60" fill="#c9a36a"/>';
      s+='<path d="M64 166 L256 166 L240 150 L80 150Z" fill="'+AC.cream+'"/><ellipse cx="160" cy="150" rx="56" ry="12" fill="#8b5a30"/><ellipse cx="160" cy="146" rx="46" ry="8" fill="#e8c27a"/>';
      s+='<rect x="76" y="120" width="34" height="30" rx="8" fill="#a0693a"/><path d="M80 120 Q93 108 106 120" stroke="#5a3a20" stroke-width="3" fill="none"/>';
      [[224,140],[236,142],[230,134]].forEach(function(d){s+='<ellipse cx="'+d[0]+'" cy="'+d[1]+'" rx="6" ry="4" fill="#6b3418"/>'});
      return A(s,"A wedding meal laid out: a big dish of food, a cooking pot and some dates");
    },
    ar_uhud:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(250,34,.9)+'<path d="M0 140 Q40 96 90 90 Q140 50 190 70 Q240 56 280 92 Q306 106 320 120 L320 160 L0 160Z" fill="#b5634a"/><path d="M60 110 Q110 80 150 92 M200 80 Q240 76 270 98" stroke="#8c4733" stroke-width="3" fill="none"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      return A(s,"Mount Uhud rising above the plain");
    },
    ar_coins:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#c9a36a"/>';
      [[90,144],[160,138],[230,144]].forEach(function(b){s+='<path d="M'+(b[0]-26)+' '+(b[1]+12)+' Q'+(b[0]-30)+' '+(b[1]-28)+' '+b[0]+' '+(b[1]-34)+' Q'+(b[0]+30)+' '+(b[1]-28)+' '+(b[0]+26)+' '+(b[1]+12)+'Z" fill="#8b5a30"/><path d="M'+(b[0]-10)+' '+(b[1]-34)+' L'+(b[0]+10)+' '+(b[1]-34)+'" stroke="#e0b84a" stroke-width="4"/>'});
      [[60,166],[120,170],[200,168],[262,166],[150,174]].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="7" fill="#e0b84a"/>'});
      return A(s,"Three money bags and gold coins");
    },
    ar_coins2:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="140" width="320" height="50" fill="'+AC.sand+'"/>';
      [[80,150,'#d9dde3'],[110,156,'#d9dde3'],[95,142,'#d9dde3'],[200,150,'#e0b84a'],[230,156,'#e0b84a'],[215,142,'#e0b84a']].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="11" fill="'+c[2]+'"/>'});
      s+='<path d="M40 176 L140 176 M180 176 L280 176" stroke="#b9975c" stroke-width="3"/>';
      return A(s,"Silver coins on one side and gold coins on the other");
    },
    ar_tabuk:function(){
      var s='<rect width="320" height="190" fill="#f3d9a8"/>'+sunAt(250,46)+'<rect y="124" width="320" height="66" fill="#d8b77a"/>';
      s+='<path d="M20 150 L60 156 L50 170 M60 156 L100 150 M140 160 L180 166 L170 182 M180 166 L230 160 M250 150 L290 158" stroke="#a8864e" stroke-width="2.5" fill="none"/>';
      s+='<g transform="translate(70 128) scale(.7)"><path d="M-2 0 Q2 -25 0 -50 L4 -50 Q6 -25 3 0Z" fill="'+AC.brown+'"/><path d="M2 -50 Q-14 -56 -22 -46 M2 -50 Q18 -56 26 -46" stroke="#a0863a" stroke-width="4" fill="none"/></g>';
      return A(s,"Dry, cracked ground under a hot sun, with a thin palm tree: a year of drought");
    },
    ar_prayer:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(270,60)+'<rect y="120" width="320" height="70" fill="'+AC.sand+'"/>';
      [[60,118,.7],[110,116,.6],[290,120,.65]].forEach(function(t){s+='<path transform="translate('+t[0]+' '+t[1]+') scale('+t[2]+')" d="M-30 0 L0 -36 L30 0Z" fill="#f2e6c8"/>'});
      [[110,150],[160,150],[210,150],[135,172],[185,172]].forEach(function(m){s+='<rect x="'+(m[0]-18)+'" y="'+(m[1]-8)+'" width="36" height="16" rx="3" fill="#2f8f57"/><path d="M'+(m[0]-12)+' '+(m[1]-8)+' L'+m[0]+' '+(m[1]-14)+' L'+(m[0]+12)+' '+(m[1]-8)+'" fill="#246f43"/>'});
      return A(s,"Rows of prayer mats laid out on the sand near the tents at Tabuk");
    },
    ar_howdah:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(296,150,.85);
      [[110,150],[200,150]].forEach(function(h){s+='<rect x="'+(h[0]-34)+'" y="'+(h[1]-14)+'" width="68" height="14" fill="'+AC.brown+'"/><path d="M'+(h[0]-36)+' '+(h[1]-14)+' Q'+h[0]+' '+(h[1]-74)+' '+(h[0]+36)+' '+(h[1]-14)+'Z" fill="#2f8f57"/><path d="M'+(h[0]-20)+' '+(h[1]-30)+' Q'+h[0]+' '+(h[1]-56)+' '+(h[0]+20)+' '+(h[1]-30)+'" stroke="#e0b84a" stroke-width="3" fill="none"/>'});
      return A(s,"Two howdahs covered with green cloth, ready for a journey");
    },
    ar_purses:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#c9a36a"/>';
      [[50,'#8b5a30'],[100,'#a0693a'],[150,'#8b5a30'],[200,'#a0693a'],[250,'#8b5a30']].forEach(function(b){s+='<path d="M'+(b[0]-14)+' 156 Q'+(b[0]-18)+' 126 '+b[0]+' 120 Q'+(b[0]+18)+' 126 '+(b[0]+14)+' 156Z" fill="'+b[1]+'"/><path d="M'+(b[0]-6)+' 120 L'+(b[0]+6)+' 120" stroke="#e0b84a" stroke-width="3"/>'});
      return A(s,"A row of small purses of money, ready to be shared out");
    },
    ar_caravan:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(60,50)+'<path d="M0 128 Q80 112 160 124 T320 118 L320 190 L0 190Z" fill="'+AC.sand2+'"/>';
      for(var k=0;k<9;k++){var x=120+k*22,y=122-k*2;s+='<ellipse cx="'+x+'" cy="'+y+'" rx="8" ry="4" fill="#7a5a3a" stroke="none"/><rect x="'+(x-6)+'" y="'+y+'" width="2" height="6" fill="#7a5a3a" stroke="none"/><rect x="'+(x+4)+'" y="'+y+'" width="2" height="6" fill="#7a5a3a" stroke="none"/><rect x="'+(x-4)+'" y="'+(y-7)+'" width="8" height="4" fill="#e0b84a" stroke="none"/>'}
      s+='<path d="M0 160 Q90 150 170 160 T320 156 L320 190 L0 190Z" fill="'+AC.sand+'"/>';
      return A(s,"A long caravan far away on the sand at sunset, loaded with goods");
    },
    ar_gate:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(276,34)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<rect x="40" y="70" width="60" height="84" fill="'+AC.cream+'"/><rect x="180" y="70" width="60" height="84" fill="'+AC.cream+'"/><path d="M100 154 L100 96 Q140 60 180 96 L180 154Z" fill="'+AC.sky+'"/><rect x="34" y="64" width="212" height="10" fill="'+AC.sand2+'"/>';
      [[120,160],[146,164],[170,158],[134,148],[158,148]].forEach(function(b){s+='<ellipse cx="'+b[0]+'" cy="'+b[1]+'" rx="13" ry="10" fill="#d8c49a"/>'});
      return A(s,"Sacks of wheat and flour piled in the gateway of Madinah");
    },
    ar_food:function(){
      var s='<rect width="320" height="190" fill="#e7b98a"/>'+sunAt(250,120)+'<rect y="120" width="320" height="70" fill="#9b7b5e"/>';
      s+='<path d="M80 160 L240 160 L226 146 L94 146Z" fill="'+AC.cream+'"/><ellipse cx="140" cy="146" rx="30" ry="8" fill="#8b5a30"/><ellipse cx="140" cy="143" rx="24" ry="5" fill="#e8c27a"/><path d="M190 146 L210 146 L206 128 L194 128Z" fill="#cfe3ee"/>';
      return A(s,"A bowl of food and a cup of water at sunset, when a fasting person breaks the fast");
    },
    ar_will:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="132" width="320" height="58" fill="#8b5a30"/>';
      s+='<rect x="70" y="110" width="120" height="60" fill="#fffaf0"/><path d="M84 124 L176 124 M84 136 L176 136 M84 148 L150 148" stroke="#9a8a6a" stroke-width="2"/><rect x="62" y="104" width="10" height="72" rx="5" fill="#efe2bf"/><rect x="188" y="104" width="10" height="72" rx="5" fill="#efe2bf"/>';
      [[226,152],[244,158],[234,142],[258,150]].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="8" fill="#e0b84a"/>'});
      return A(s,"An open written will beside some gold coins");
    },
    ar_dusk:function(){
      var s='<rect width="320" height="190" fill="#c9895a"/>'+'<circle cx="250" cy="48" r="13" fill="'+AC.gold+'"/><circle cx="256" cy="44" r="11" fill="#c9895a"/><rect y="140" width="320" height="50" fill="#7a5a40"/>'+palm(70,144,1)+palm(130,146,.8)+palm(250,144,.9);
      return A(s,"Palm trees in Madinah at dusk, under a new moon");
    },
    sd_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(30,150,.85);
      s+='<path d="M110 40 Q190 100 110 160" stroke="#8b5a30" stroke-width="7" fill="none"/><path d="M110 40 L110 160" stroke="#5a3a20" stroke-width="2"/>';
      s+='<path d="M200 70 L260 150 M214 70 L270 142" stroke="#5a3a20" stroke-width="3"/><path d="M196 64 L204 76 L194 76Z M210 64 L218 76 L208 76Z" fill="#9aa3ad"/><path d="M256 146 l8 10 M266 138 l8 10" stroke="#c0392b" stroke-width="4"/>';
      return A(s,"A bow and two arrows on the sand beside a palm tree");
    },
    sd_bows:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(270,40)+'<rect y="140" width="320" height="50" fill="#c9a36a"/>';
      s+='<rect x="40" y="70" width="40" height="80" fill="#e6d3a8"/><circle cx="60" cy="90" r="14" fill="#fff" stroke="#c0392b" stroke-width="4"/><circle cx="60" cy="90" r="6" fill="#c0392b"/>';
      s+='<path d="M140 150 Q190 110 240 150" stroke="#8b5a30" stroke-width="6" fill="none"/><path d="M140 150 L240 150" stroke="#5a3a20" stroke-width="1.5"/>';
      [[150,168],[170,170],[190,168],[210,170]].forEach(function(a){s+='<path d="M'+a[0]+' '+a[1]+' L'+(a[0]+60)+' '+(a[1]-4)+'" stroke="#5a3a20" stroke-width="2.5"/>'});
      return A(s,"A target, a bow and a row of arrows being made");
    },
    sd_moon:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<circle cx="220" cy="54" r="22" fill="#fff6e0"/><rect y="110" width="320" height="80" fill="#14203a"/>';
      s+='<path d="M0 126 Q20 120 40 126 T80 126 T120 126 T160 126 T200 126 T240 126 T280 126 T320 126" stroke="#3b5785" stroke-width="3" fill="none"/><path d="M190 120 L250 120 L236 190 L204 190Z" fill="#fff6e0" opacity=".25"/>';
      return A(s,"A bright moon shining over dark water at night");
    },
    sd_bowl:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="130" width="320" height="60" fill="#c9a36a"/>';
      s+='<ellipse cx="130" cy="150" rx="40" ry="10" fill="#8b5a30"/><ellipse cx="130" cy="146" rx="32" ry="6" fill="#e8c27a"/><path d="M200 150 L230 150 L224 120 L206 120Z" fill="#cfe3ee"/><path d="M206 128 L224 128" stroke="#7fb0c8" stroke-width="3"/>';
      [[86,160],[96,164]].forEach(function(d){s+='<ellipse cx="'+d[0]+'" cy="'+d[1]+'" rx="6" ry="4" fill="#6b3418"/>'});
      return A(s,"A dish of food, some dates and a cup of water, left untouched");
    },
    sd_sword:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<path d="M90 120 L240 120" stroke="#9aa3ad" stroke-width="9"/><path d="M240 116 L256 120 L240 124Z" fill="#9aa3ad"/><rect x="80" y="108" width="8" height="24" fill="#5a3a20"/><rect x="62" y="116" width="20" height="8" fill="#8b5a30"/>';
      s+='<path d="M120 124 Q150 170 190 124" stroke="#8b5a30" stroke-width="4" fill="none"/><circle cx="138" cy="148" r="5" fill="#5a3a20"/><circle cx="172" cy="148" r="5" fill="#5a3a20"/>';
      return A(s,"A sword with its belt tied in knots to make it shorter");
    },
    sd_quiver:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(240,34,.9)+'<path d="M0 140 Q40 96 90 90 Q140 50 190 70 Q240 56 280 92 Q306 106 320 120 L320 160 L0 160Z" fill="#b5634a"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<rect x="140" y="120" width="26" height="50" rx="6" fill="#8b5a30"/>';
      [[146,98],[154,94],[162,100]].forEach(function(a){s+='<path d="M'+a[0]+' 124 L'+a[0]+' '+a[1]+'" stroke="#5a3a20" stroke-width="2.5"/><path d="M'+(a[0]-4)+' '+a[1]+' l4 -8 l4 8Z" fill="#c0392b"/>'});
      return A(s,"A quiver of arrows on the plain below Mount Uhud");
    },
    sd_banner:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(40,150,.85)+palm(290,150,.8);
      s+='<rect x="158" y="40" width="5" height="112" fill="#5a3a20"/><path d="M163 44 Q200 36 226 50 Q200 64 163 64Z" fill="#2f8f57"/>';
      return A(s,"A green banner on a tall pole, ready to be given to the army's leader");
    },
    sd_road:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(250,46)+'<rect y="120" width="320" height="70" fill="'+AC.sand+'"/>'+palm(40,124,.8)+palm(80,126,.65);
      s+='<path d="M120 190 L180 120 L196 120 L230 190Z" fill="#d9bd80"/><path d="M180 120 L196 120" stroke="#b9975c" stroke-width="2"/>';
      return A(s,"A long road leading out of Madinah towards the east");
    },
    sd_river:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,36,.9)+'<rect y="110" width="320" height="80" fill="#b9c98a"/>'+palm(270,116,.8);
      s+='<path d="M0 150 Q80 130 160 150 T320 146 L320 170 Q240 168 160 172 T0 172Z" fill="#4f9ec4"/>';
      [[90,104],[130,100],[170,104]].forEach(function(f){s+='<rect x="'+f[0]+'" y="'+(f[1]-40)+'" width="3" height="44" fill="#5a3a20"/><path d="M'+(f[0]+3)+' '+(f[1]-40)+' L'+(f[0]+26)+' '+(f[1]-34)+' L'+(f[0]+3)+' '+(f[1]-28)+'Z" fill="#2f8f57"/>'});
      return A(s,"Green banners on the grassy plain of al-Qadisiyyah, beside a river");
    },
    sd_jubba:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#8b5a30"/>';
      s+='<path d="M110 60 L140 50 L180 50 L210 60 L236 130 L206 136 L200 104 L200 160 L120 160 L120 104 L114 136 L84 130Z" fill="#b8a07a"/><path d="M140 50 L160 70 L180 50" stroke="#8a7350" stroke-width="3" fill="none"/>';
      s+='<path d="M140 110 l8 4 M170 130 l10 -2 M130 140 l6 6" stroke="#8a7350" stroke-width="2"/>';
      return A(s,"An old, worn wool cloak with patches");
    },
    us_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(270,40)+'<rect y="140" width="320" height="50" fill="'+AC.sand+'"/>'+palm(30,144,.8);
      s+='<path d="M90 150 L90 96 L160 70 L230 96 L230 150Z" fill="'+AC.cream+'"/><path d="M84 98 L160 64 L236 98" stroke="#8b5a30" stroke-width="5" fill="none"/><rect x="146" y="112" width="28" height="38" rx="12" fill="#8b5a30"/>';
      s+='<rect x="250" y="126" width="34" height="14" fill="#8b5a30"/><ellipse cx="267" cy="124" rx="18" ry="6" fill="#e8c27a"/>';
      return A(s,"A welcoming house with a big dish of food outside, ready for travellers");
    },
    us_split:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(160,40)+'<rect y="110" width="320" height="80" fill="'+AC.sand+'"/>';
      s+='<path d="M150 190 L156 120 L164 120 L170 190Z" fill="'+AC.sand2+'"/><path d="M150 190 L40 120 L52 118 L160 180Z" fill="'+AC.sand2+'"/><path d="M170 190 L268 118 L280 120 L160 180Z" fill="'+AC.sand2+'"/>';
      return A(s,"One road splitting into three, going different ways");
    },
    us_camel:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<rect x="236" y="96" width="10" height="56" fill="'+AC.brown+'"/><circle cx="241" cy="86" r="30" fill="#5f9b4f"/><circle cx="222" cy="98" r="18" fill="#5f9b4f"/><circle cx="262" cy="98" r="18" fill="#5f9b4f"/>';
      s+=camel(130,150,1);
      return A(s,"A camel resting beside a shady tree on the way to Madinah");
    },
    us_lamp:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="132" width="320" height="58" fill="#5a3f2a"/>';
      s+='<path d="M120 134 Q160 104 200 134Z" fill="#8b5a30"/><path d="M190 126 L214 114" stroke="#8b5a30" stroke-width="10"/><path d="M216 116 Q202 98 216 76 Q230 98 216 116Z" fill="'+AC.gold+'"/>';
      return A(s,"A small oil lamp glowing at night");
    },
    us_night:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<circle cx="240" cy="50" r="16" fill="'+AC.cream+'"/><circle cx="248" cy="44" r="14" fill="'+AC.night+'"/><rect y="140" width="320" height="50" fill="#3a3428"/>'+palm(60,144,.9)+palm(120,146,.7);
      return A(s,"A quiet night in Madinah with a new moon over the palm trees");
    },
    jh_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(40,150,.8);
      s+='<rect x="150" y="34" width="5" height="118" fill="#5a3a20"/><path d="M155 38 L214 48 L196 62 L214 76 L155 82Z" fill="#2b2620"/>';
      return A(s,"A dark banner on a tall pole in the desert: the first banner given to Abdullah");
    },
    jh_empty:function(){
      var s='<rect width="320" height="190" fill="#e6cfa0"/><rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>';
      [[50,'#fbf1dc'],[140,'#f6e6c4'],[230,'#fbf1dc']].forEach(function(h){s+='<rect x="'+h[0]+'" y="84" width="70" height="62" fill="'+h[1]+'"/><rect x="'+(h[0]+26)+'" y="110" width="18" height="36" fill="#6b4a2e"/><path d="M'+(h[0]+44)+' 110 L'+(h[0]+54)+' 116 L'+(h[0]+54)+' 150 L'+(h[0]+44)+' 146Z" fill="#8b5a30"/>'});
      s+='<path d="M20 60 Q60 50 90 64 M120 40 Q170 30 210 44 M240 66 Q270 58 300 68" stroke="#c9a36a" stroke-width="3" fill="none"/>';
      return A(s,"Empty houses with open doors and dusty wind blowing past");
    },
    jh_garden:function(){
      var s='<rect width="320" height="190" fill="#d8f0e4"/>'+sunAt(260,40)+'<rect y="130" width="320" height="60" fill="#8fc57a"/>';
      s+='<path d="M0 160 Q80 150 160 162 T320 156" stroke="#4f9ec4" stroke-width="10" fill="none"/>';
      [[50,130],[110,126],[210,128],[280,132]].forEach(function(t){s+='<rect x="'+(t[0]-4)+'" y="'+(t[1]-40)+'" width="8" height="42" fill="'+AC.brown+'"/><circle cx="'+t[0]+'" cy="'+(t[1]-48)+'" r="22" fill="#3f8f4f"/><circle cx="'+(t[0]-8)+'" cy="'+(t[1]-52)+'" r="4" fill="#e8922a"/><circle cx="'+(t[0]+8)+'" cy="'+(t[1]-42)+'" r="4" fill="#c0392b"/>'});
      return A(s,"A green garden with fruit trees and a flowing river");
    },
    jh_nakhla:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(60,44)+'<path d="M0 120 L60 70 L110 110 L170 60 L230 104 L280 74 L320 100 L320 190 L0 190Z" fill="#9b7b5e"/><rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>'+palm(120,150,.8)+palm(160,152,.95)+palm(200,150,.75);
      return A(s,"Palm trees in the valley of Nakhla, between the mountains");
    },
    jh_door:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(40,154,.8);
      [[110,140],[136,144],[124,128]].forEach(function(b){s+='<ellipse cx="'+b[0]+'" cy="'+b[1]+'" rx="14" ry="9" fill="#a0693a"/>'});
      s+='<path d="M180 160 Q186 124 216 120 L236 120 Q262 126 266 160Z" fill="#8b5a30"/><path d="M196 140 L250 140" stroke="#5a3a20" stroke-width="3"/>';
      return A(s,"Leather bags and bundles of goods from the caravan, left untouched");
    },
    jh_book:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="148" width="320" height="42" fill="#8b5a30"/>';
      s+='<path d="M110 150 L210 150 L160 120Z" fill="#6b4a2e"/><path d="M160 126 L100 110 L100 60 L160 76Z" fill="#fffaf0"/><path d="M160 126 L220 110 L220 60 L160 76Z" fill="#fffaf0"/><path d="M110 76 L150 86 M110 88 L150 98 M170 86 L210 76 M170 98 L210 88" stroke="#2f8f57" stroke-width="2"/>';
      return A(s,"An open Qur'an on a wooden stand");
    },
    jh_grave:function(){
      var s='<rect width="320" height="190" fill="#e7b98a"/>'+sunAt(250,110)+'<path d="M0 130 Q40 96 90 90 Q140 60 190 76 Q240 64 280 96 Q306 106 320 116 L320 190 L0 190Z" fill="#b5634a"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<ellipse cx="150" cy="156" rx="46" ry="10" fill="#a8864e"/><rect x="104" y="148" width="5" height="12" fill="#7a5a3a"/><rect x="192" y="148" width="5" height="12" fill="#7a5a3a"/>';
      return A(s,"A simple grave at the foot of Mount Uhud at sunset");
    },
    ms_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<path d="M0 130 L60 90 L120 124 L190 80 L250 116 L320 96 L320 190 L0 190Z" fill="#b59a72"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<path d="M90 160 L90 96" stroke="#5a3a20" stroke-width="5"/><path d="M90 96 Q90 82 102 84" stroke="#5a3a20" stroke-width="5" fill="none"/>';
      [[150,150],[190,156],[230,148]].forEach(function(p){s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="18" ry="12" fill="#f6f1e4"/><circle cx="'+(p[0]+18)+'" cy="'+(p[1]-6)+'" r="7" fill="#f6f1e4"/>'});
      return A(s,"A shepherd's staff and a few sheep in a mountain valley of Makkah");
    },
    ms_sheep:function(){
      var s='<rect width="320" height="190" fill="#f3d9a8"/>'+sunAt(270,40)+'<path d="M0 120 L50 84 L110 116 L170 74 L230 110 L320 86 L320 190 L0 190Z" fill="#a8865e"/><rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      [[70,150],[110,156],[150,148],[200,158],[240,150]].forEach(function(p){s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="18" ry="12" fill="#f6f1e4"/><circle cx="'+(p[0]+18)+'" cy="'+(p[1]-6)+'" r="7" fill="#f6f1e4"/><rect x="'+(p[0]-10)+'" y="'+(p[1]+8)+'" width="3" height="8" fill="#5a3a20" stroke="none"/><rect x="'+(p[0]+8)+'" y="'+(p[1]+8)+'" width="3" height="8" fill="#5a3a20" stroke="none"/>'});
      return A(s,"A flock of sheep grazing in a hot, dry mountain pass");
    },
    ms_bowl:function(){
      var s='<rect width="320" height="190" fill="#f3d9a8"/>'+sunAt(60,40)+'<rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>';
      s+='<path d="M110 150 Q160 186 210 150Z" fill="#9b8a70"/><ellipse cx="160" cy="150" rx="50" ry="10" fill="#8a7a60"/><ellipse cx="160" cy="150" rx="42" ry="7" fill="#fffdf6"/>';
      s+='<ellipse cx="250" cy="150" rx="18" ry="12" fill="#f6f1e4"/><circle cx="268" cy="144" r="7" fill="#f6f1e4"/>';
      return A(s,"A hollow stone filled with fresh milk, next to a small sheep");
    },
    ms_sandals:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#c9a36a"/>';
      s+='<ellipse cx="110" cy="156" rx="16" ry="34" transform="rotate(80 110 156)" fill="#8b5a30"/><ellipse cx="150" cy="166" rx="16" ry="34" transform="rotate(80 150 166)" fill="#8b5a30"/>';
      s+='<path d="M210 166 L250 70" stroke="#6b4a2e" stroke-width="6"/><path d="M262 160 L270 120" stroke="#b9975c" stroke-width="5"/>';
      return A(s,"A pair of sandals, a walking stick and a siwak");
    },
    ms_lamp:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="140" width="320" height="50" fill="#3a3428"/>';
      [40,120,200,280].forEach(function(x){s+='<rect x="'+(x-6)+'" y="70" width="12" height="74" fill="#8b5a30"/>'});
      s+='<path d="M20 70 L300 70" stroke="#5a3a20" stroke-width="8"/><path d="M150 140 Q160 132 176 140Z" fill="#8b5a30"/><path d="M170 136 Q164 128 170 120 Q176 128 170 136Z" fill="'+AC.gold+'"/>';
      return A(s,"The mosque of Madinah at night, with palm-trunk pillars and a small lamp");
    },
    ms_books:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#8b5a30"/>';
      [[80,'#2f8f57'],[120,'#8b5a30'],[160,'#1d9a93'],[200,'#c0392b']].forEach(function(b){s+='<rect x="'+b[0]+'" y="96" width="34" height="52" fill="'+b[1]+'"/><rect x="'+(b[0]+6)+'" y="104" width="22" height="4" fill="'+AC.gold+'"/>'});
      return A(s,"A row of written copies of the Qur'an");
    },
    ms_arafa:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<path d="M90 150 Q130 90 170 92 Q210 90 240 150Z" fill="#b59a72"/><rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<rect x="163" y="76" width="6" height="22" fill="#f6f1e4"/>';
      [[40,152],[70,156],[270,152],[300,156]].forEach(function(t){s+='<path d="M'+(t[0]-16)+' '+t[1]+' L'+t[0]+' '+(t[1]-22)+' L'+(t[0]+16)+' '+t[1]+'Z" fill="#fff6e0"/>'});
      return A(s,"The Mount of Mercy at Arafa, with white tents of the pilgrims");
    },
    ms_night:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<path d="M0 140 Q80 126 160 138 T320 132 L320 190 L0 190Z" fill="#2c2a3a"/>';
      for(var k=0;k<6;k++){var x=90+k*30,y=134-k*2;s+='<ellipse cx="'+x+'" cy="'+y+'" rx="9" ry="4" fill="#4a4258" stroke="none"/><rect x="'+(x-6)+'" y="'+y+'" width="2" height="7" fill="#4a4258" stroke="none"/><rect x="'+(x+4)+'" y="'+y+'" width="2" height="7" fill="#4a4258" stroke="none"/>'}
      return A(s,"Dark shapes of a caravan of camels at night under the stars");
    },
    ms_dusk:function(){
      var s='<rect width="320" height="190" fill="#c9895a"/><circle cx="250" cy="48" r="13" fill="'+AC.gold+'"/><circle cx="256" cy="44" r="11" fill="#c9895a"/><rect y="140" width="320" height="50" fill="#7a5a40"/>';
      s+='<path d="M110 140 L110 100 L170 100 L170 140Z" fill="#a8865e"/><path d="M124 100 L124 86 L156 86 L156 100" fill="#fffaf0"/><path d="M128 92 L152 92" stroke="#2f8f57" stroke-width="2"/>';
      return A(s,"An open Qur'an on a ledge at dusk, under a new moon");
    },
    ib_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#8b5a30"/>';
      s+='<path d="M60 150 L60 100 L130 110 L130 150Z" fill="#2f8f57"/><path d="M130 150 L130 110 L200 100 L200 150Z" fill="#246f43"/><path d="M76 116 L118 122 M76 128 L118 132 M142 122 L186 116 M142 132 L186 128" stroke="'+AC.gold+'" stroke-width="2"/>';
      s+='<path d="M230 150 L240 80" stroke="#5a3a20" stroke-width="3"/><path d="M240 80 L250 70 L246 84Z" fill="#2b2620"/><rect x="250" y="130" width="24" height="20" rx="4" fill="#2b2620"/>';
      return A(s,"An open book, a reed pen and an ink pot");
    },
    ib_cradle:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(260,50)+'<rect y="140" width="320" height="50" fill="#c9a36a"/>';
      s+='<path d="M110 120 Q160 170 210 120Z" fill="#8b5a30"/><path d="M104 120 L216 120" stroke="#5a3a20" stroke-width="5"/><path d="M120 120 Q160 104 200 120" fill="#fff6e0"/><path d="M110 150 L100 166 M210 150 L220 166" stroke="#5a3a20" stroke-width="5"/>';
      [[60,152],[74,156],[66,146]].forEach(function(d){s+='<ellipse cx="'+d[0]+'" cy="'+d[1]+'" rx="6" ry="4" fill="#6b3418"/>'});
      return A(s,"A baby's cradle with soft blankets, and a few dates beside it");
    },
    ib_jug:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<path d="M140 150 Q126 120 146 104 L146 92 L172 92 L172 104 Q194 120 180 150Z" fill="#c07a4a"/><path d="M180 110 Q198 110 196 130" stroke="#c07a4a" stroke-width="5" fill="none"/><path d="M140 104 L126 96" stroke="#c07a4a" stroke-width="5"/>';
      s+='<path d="M200 150 L260 150 L250 140 L210 140Z" fill="#cfe3ee"/>';
      return A(s,"A clay water jug ready for wudu, beside a basin");
    },
    ib_mat:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="120" width="320" height="70" fill="#d8c49a"/>';
      s+='<path d="M90 176 L150 176 L146 130 L94 130Z" fill="#2f8f57"/><path d="M98 130 L120 120 L142 130" fill="#246f43"/>';
      s+='<path d="M170 176 L230 176 L226 136 L174 136Z" fill="#1d9a93"/><path d="M178 136 L200 126 L222 136" fill="#157a74"/>';
      return A(s,"Two prayer mats, one a little behind the other");
    },
    ib_doorstep:function(){
      var s='<rect width="320" height="190" fill="#f3d9a8"/>'+sunAt(160,30)+'<rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<rect x="60" y="60" width="200" height="94" fill="'+AC.cream+'"/><rect x="140" y="96" width="40" height="58" fill="#8b5a30"/><path d="M110 166 L210 166 L200 154 L120 154Z" fill="#b5634a"/>';
      s+='<path d="M10 120 Q40 112 70 122 M240 110 Q270 102 300 112" stroke="#c9a36a" stroke-width="3" fill="none"/>';
      return A(s,"A cloak spread out at a closed door in the midday heat, with dust blowing");
    },
    ib_stirrup:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<rect x="100" y="96" width="120" height="18" rx="9" fill="#8b5a30"/><path d="M130 114 L130 140" stroke="#5a3a20" stroke-width="3"/><path d="M120 140 Q130 154 140 140Z" fill="#9aa3ad"/><path d="M220 100 Q250 96 270 120" stroke="#5a3a20" stroke-width="3" fill="none"/>';
      return A(s,"A saddle with a hanging stirrup and reins");
    },
    ib_books:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#8b5a30"/>';
      [[70,'#c0392b',60],[104,'#2f8f57',70],[138,'#1d9a93',56],[172,'#8b5a30',74],[206,'#e8922a',62]].forEach(function(b){s+='<rect x="'+b[0]+'" y="'+(148-b[2])+'" width="30" height="'+b[2]+'" fill="'+b[1]+'"/><rect x="'+(b[0]+5)+'" y="'+(156-b[2])+'" width="20" height="4" fill="'+AC.gold+'"/>'});
      return A(s,"A shelf of many books");
    },
    ib_council:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="130" width="320" height="60" fill="#c9a36a"/>';
      s+='<path d="M40 150 L280 150 L270 132 L50 132Z" fill="#b5634a"/>';
      [70,110,150,190,230].forEach(function(x){s+='<rect x="'+(x-14)+'" y="136" width="28" height="12" rx="6" fill="#2f8f57"/>'});
      return A(s,"A long rug with cushions laid out for a meeting");
    },
    ib_tents:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+'<rect y="140" width="320" height="50" fill="'+AC.sand+'"/>';
      [[90,140,1],[150,138,1.2],[220,140,1],[270,142,.8]].forEach(function(t){s+='<path transform="translate('+t[0]+' '+t[1]+') scale('+t[2]+')" d="M-30 0 L0 -40 L30 0Z" fill="#8b6a4a"/>'});
      return A(s,"A camp of many tents on the open plain");
    },
    ib_school:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#c9a36a"/>';
      s+='<rect x="140" y="110" width="40" height="34" fill="#8b5a30"/><path d="M148 110 L172 110 L172 100 L148 100Z" fill="#fffaf0"/>';
      [[60,160],[100,166],[220,166],[260,160],[80,176],[240,176]].forEach(function(c){s+='<rect x="'+(c[0]-14)+'" y="'+(c[1]-6)+'" width="28" height="12" rx="6" fill="#1d9a93"/>'});
      return A(s,"A teacher's book stand with many cushions for students around it");
    },
    ib_wind:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect x="80" y="40" width="160" height="120" fill="#3a3428"/><rect x="92" y="52" width="136" height="108" fill="#1f2a44"/>';
      s+='<path d="M92 52 Q120 100 104 160 L92 160Z" fill="#b5634a"/><path d="M228 52 Q196 100 214 160 L228 160Z" fill="#b5634a"/>';
      return A(s,"A window at night, with its curtains moving in the wind");
    },
    ib_dusk:function(){
      var s='<rect width="320" height="190" fill="#c9895a"/><circle cx="250" cy="48" r="13" fill="'+AC.gold+'"/><circle cx="256" cy="44" r="11" fill="#c9895a"/><path d="M0 130 L80 96 L150 126 L230 90 L320 124 L320 190 L0 190Z" fill="#8b6a4a"/><rect y="150" width="320" height="40" fill="#7a5a40"/>';
      return A(s,"Hills at dusk, under a new moon");
    },
    sz_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<path d="M0 140 Q80 126 160 138 T320 132 L320 190 L0 190Z" fill="#6b5a44"/>';
      s+='<path d="M160 190 Q150 160 170 140" stroke="#c9a36a" stroke-width="10" fill="none"/><circle cx="230" cy="40" r="5" fill="'+AC.gold+'"/>';
      return A(s,"A desert path under a starry sky, with one bright star ahead");
    },
    sz_sheep:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+kaaba(250,150,.8);
      [[80,156],[130,160]].forEach(function(p){s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="22" ry="14" fill="#f6f1e4"/><circle cx="'+(p[0]+22)+'" cy="'+(p[1]-8)+'" r="8" fill="#f6f1e4"/><path d="M'+(p[0]-14)+' '+(p[1]-10)+' Q'+p[0]+' '+(p[1]-2)+' '+(p[0]+14)+' '+(p[1]-10)+'" stroke="#c0392b" stroke-width="3" fill="none"/><circle cx="'+p[0]+'" cy="'+(p[1]-4)+'" r="3" fill="'+AC.gold+'"/>'});
      return A(s,"Two sheep decorated with ribbons, near the Ka'bah");
    },
    sz_monastery:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,36,.9)+'<path d="M0 140 Q80 110 160 124 T320 116 L320 190 L0 190Z" fill="#9fb07a"/>';
      s+='<rect x="140" y="80" width="70" height="66" fill="#d9cdb4"/><rect x="164" y="112" width="20" height="34" rx="10" fill="#6b4a2e"/><rect x="152" y="92" width="10" height="12" fill="#6b4a2e"/><rect x="188" y="92" width="10" height="12" fill="#6b4a2e"/>';
      [[60,140],[100,136],[250,138],[290,142]].forEach(function(t){s+='<rect x="'+(t[0]-3)+'" y="'+(t[1]-24)+'" width="6" height="26" fill="'+AC.brown+'"/><circle cx="'+t[0]+'" cy="'+(t[1]-30)+'" r="14" fill="#7d8f55"/>'});
      return A(s,"An old stone house among olive trees in the green land of al-Sham");
    },
    sz_road:function(){
      var s='<rect width="320" height="190" fill="#e7b98a"/>'+sunAt(70,110)+'<rect y="120" width="320" height="70" fill="#c9a36a"/>';
      s+='<path d="M200 190 L170 120 L180 120 L240 190Z" fill="#d9bd80"/>';
      return A(s,"A lonely road through the desert at sunset");
    },
    sz_yarmuk:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(240,34,.9)+'<path d="M0 110 L70 80 L140 104 L220 70 L320 100 L320 190 L0 190Z" fill="#9b8a64"/><rect y="140" width="320" height="50" fill="#b9c98a"/>';
      s+='<path d="M0 166 Q80 150 160 166 T320 160 L320 176 Q240 178 160 180 T0 178Z" fill="#4f9ec4"/>';
      [[80,140],[110,138],[140,140]].forEach(function(f){s+='<rect x="'+f[0]+'" y="'+(f[1]-40)+'" width="3" height="42" fill="#5a3a20"/><path d="M'+(f[0]+3)+' '+(f[1]-40)+' L'+(f[0]+24)+' '+(f[1]-34)+' L'+(f[0]+3)+' '+(f[1]-28)+'Z" fill="#2f8f57"/>'});
      return A(s,"Green banners on the plain beside the Yarmuk river, below the hills");
    },
    sz_damascus:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="140" width="320" height="50" fill="#9fb07a"/>';
      s+='<rect x="40" y="96" width="240" height="50" fill="#d9cdb4"/>';
      [60,110,160,210,260].forEach(function(x){s+='<rect x="'+(x-8)+'" y="86" width="16" height="12" fill="#d9cdb4"/>'});
      s+='<path d="M140 146 L140 116 Q160 98 180 116 L180 146Z" fill="#6b4a2e"/>';
      [[20,140],[300,140]].forEach(function(t){s+='<rect x="'+(t[0]-3)+'" y="'+(t[1]-24)+'" width="6" height="26" fill="'+AC.brown+'"/><circle cx="'+t[0]+'" cy="'+(t[1]-30)+'" r="14" fill="#7d8f55"/>'});
      return A(s,"The walls and gate of Damascus among green trees");
    },
    sz_flood:function(){
      var s='<rect width="320" height="190" fill="#b8c4cc"/>'+cloud(80,34,1)+cloud(220,40,.9)+'<rect y="110" width="320" height="80" fill="#a8865e"/>';
      s+='<path d="M0 140 Q80 126 160 142 T320 136 L320 170 Q240 166 160 172 T0 168Z" fill="#7aa0b4"/><rect x="200" y="118" width="12" height="26" fill="#d9cdb4"/>';
      return A(s,"Floodwater rushing down the valley of al-Aqiq, past an old boundary stone");
    },
    sz_well:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(260,46)+'<rect y="130" width="320" height="60" fill="'+AC.sand2+'"/>'+palm(50,134,.8);
      s+='<ellipse cx="160" cy="140" rx="40" ry="10" fill="#6b4a2e"/><path d="M120 140 L120 166 Q160 180 200 166 L200 140" fill="#a8865e"/><path d="M130 140 L130 100 M190 140 L190 100 M124 100 L196 100" stroke="#5a3a20" stroke-width="5"/>';
      return A(s,"An old stone well in a field");
    },
    jf_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="110" width="320" height="80" fill="#4f9ec4"/><path d="M0 124 Q20 118 40 124 T80 124 T120 124 T160 124 T200 124 T240 124 T280 124 T320 124" stroke="#d6eef8" stroke-width="3" fill="none"/>';
      s+='<path d="M60 140 L140 140 L128 156 L72 156Z" fill="#8b5a30"/><rect x="98" y="96" width="3" height="44" fill="#5a3a20"/><path d="M101 100 L126 132 L101 132Z" fill="'+AC.cream+'"/><path d="M220 150 Q260 110 300 150" fill="#5f9b4f"/>';
      return A(s,"A small boat crossing the sea towards a green shore");
    },
    jf_drought:function(){
      var s='<rect width="320" height="190" fill="#f3d9a8"/>'+sunAt(160,40)+'<rect y="124" width="320" height="66" fill="#d8b77a"/>';
      s+='<path d="M30 150 L70 156 L60 170 M70 156 L110 150 M150 160 L190 166 L180 182 M190 166 L240 160 M250 150 L300 158" stroke="#a8864e" stroke-width="2.5" fill="none"/><ellipse cx="220" cy="140" rx="30" ry="6" fill="#c9a36a"/>';
      return A(s,"Cracked, dry ground under a hot sun, and an empty, dried-up pool");
    },
    jf_gifts:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#b5634a"/>';
      [[90,'#8b5a30'],[150,'#a0693a'],[210,'#7a4e29']].forEach(function(b){s+='<rect x="'+(b[0]-24)+'" y="100" width="48" height="42" rx="4" fill="'+b[1]+'"/><path d="M'+(b[0]-24)+' 112 L'+(b[0]+24)+' 112" stroke="'+AC.gold+'" stroke-width="3"/>'});
      return A(s,"Bundles of fine leather brought as gifts");
    },
    jf_court:function(){
      var s='<rect width="320" height="190" fill="#e9dcc4"/><rect y="140" width="320" height="50" fill="#b5634a"/>';
      [50,110,210,270].forEach(function(x){s+='<rect x="'+(x-8)+'" y="40" width="16" height="104" fill="#d9cdb4"/>'});
      s+='<rect x="130" y="90" width="60" height="54" fill="'+AC.gold+'"/><rect x="138" y="70" width="44" height="26" fill="#c9a12a"/><rect x="126" y="140" width="68" height="10" fill="#8b5a30"/>';
      return A(s,"A royal hall with pillars and an empty golden throne");
    },
    jf_lamp:function(){
      var s='<rect width="320" height="190" fill="#2b2a3a"/><rect y="140" width="320" height="50" fill="#4a3a30"/>';
      s+='<path d="M120 100 L200 100 L200 140 L120 140Z" fill="#6b4a2e"/><path d="M130 100 Q160 70 190 100" fill="#6b4a2e"/><path d="M146 126 Q160 116 176 126Z" fill="#c9a12a"/><path d="M168 122 Q162 112 168 102 Q174 112 168 122Z" fill="'+AC.gold+'"/>';
      return A(s,"A single lamp glowing in a niche in the wall");
    },
    jf_khaybar:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+'<rect y="140" width="320" height="50" fill="'+AC.sand+'"/>'+palm(40,144,.8)+palm(290,144,.8);
      [[120,90],[180,80],[230,96]].forEach(function(f){s+='<rect x="'+(f[0]-22)+'" y="'+f[1]+'" width="44" height="'+(144-f[1])+'" fill="#b59a72"/>';for(var k=0;k<3;k++)s+='<rect x="'+(f[0]-22+k*16)+'" y="'+(f[1]-8)+'" width="10" height="8" fill="#b59a72"/>'});
      return A(s,"The stone forts of Khaybar among palm trees");
    },
    jf_pot:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#c9a36a"/>';
      s+='<path d="M120 148 Q110 110 140 96 L180 96 Q210 110 200 148Z" fill="#8b5a30"/><path d="M150 96 L150 84 L170 84 L170 96" fill="#6b4a2e"/><path d="M146 120 L176 130" stroke="#5a3a20" stroke-width="3"/>';
      s+='<ellipse cx="250" cy="150" rx="26" ry="6" fill="#8a7a60"/>';
      return A(s,"An empty leather pot for ghee, cut open, beside an empty dish");
    },
    jf_home:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="140" width="320" height="50" fill="#c9a36a"/>';
      s+='<ellipse cx="110" cy="146" rx="36" ry="8" fill="#8b5a30"/>';
      [[96,140],[116,138],[132,142]].forEach(function(b){s+='<ellipse cx="'+b[0]+'" cy="'+b[1]+'" rx="10" ry="5" fill="#e8c27a"/>'});
      s+='<rect x="190" y="120" width="30" height="26" rx="6" fill="#c07a4a"/><rect x="230" y="124" width="22" height="22" rx="6" fill="#c07a4a"/>';
      return A(s,"Freshly baked bread and jars of oil, made ready for a welcome home");
    },
    jf_wings:function(){
      var s='<rect width="320" height="190" fill="#d8f0e4"/>'+sunAt(160,60)+'<rect y="140" width="320" height="50" fill="#8fc57a"/>';
      s+='<path d="M160 110 Q110 70 60 90 Q100 96 110 110 Q80 112 70 124 Q120 124 160 116Z" fill="#fff6e0"/><path d="M160 110 Q210 70 260 90 Q220 96 210 110 Q240 112 250 124 Q200 124 160 116Z" fill="#fff6e0"/>';
      return A(s,"A pair of white wings over a green garden");
    },
    uh_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(40,150,.8);
      s+='<path d="M150 150 Q140 110 160 80 Q180 110 170 150Z" fill="#2f8f57"/><path d="M160 150 Q120 130 110 104 Q140 112 160 140Z" fill="#3f8f4f"/><path d="M160 150 Q200 130 210 104 Q180 112 160 140Z" fill="#3f8f4f"/>';
      return A(s,"A young green plant standing firm in the sand");
    },
    uh_sea:function(){
      var s='<rect width="320" height="190" fill="#141a2c"/><rect y="90" width="320" height="100" fill="#1f2a44"/>';
      s+='<path d="M0 110 Q40 96 80 110 T160 110 T240 110 T320 110" stroke="#3b5785" stroke-width="4" fill="none"/><path d="M0 140 Q40 126 80 140 T160 140 T240 140 T320 140" stroke="#2c4268" stroke-width="4" fill="none"/><path d="M0 170 Q40 156 80 170 T160 170 T240 170 T320 170" stroke="#24375a" stroke-width="4" fill="none"/>';
      return A(s,"A dark, stormy sea at night, with waves on top of waves");
    },
    uh_jewels:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#b5634a"/>';
      s+='<ellipse cx="100" cy="146" rx="22" ry="8" fill="none" stroke="'+AC.gold+'" stroke-width="5"/><ellipse cx="150" cy="150" rx="18" ry="6" fill="none" stroke="'+AC.gold+'" stroke-width="5"/><circle cx="200" cy="146" r="7" fill="none" stroke="'+AC.gold+'" stroke-width="3"/><circle cx="220" cy="150" r="7" fill="none" stroke="'+AC.gold+'" stroke-width="3"/><circle cx="244" cy="148" r="4" fill="#2f8f57"/>';
      return A(s,"Golden bracelets, anklets, earrings and rings");
    },
    uh_perfume:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#8b5a30"/>';
      s+='<path d="M90 142 L90 110 Q90 96 104 96 L116 96 Q130 96 130 110 L130 142Z" fill="#e8922a"/><rect x="104" y="84" width="12" height="12" fill="#c0392b"/>';
      s+='<path d="M160 142 L160 104 L190 104 L190 142Z" fill="#1d9a93"/><rect x="168" y="94" width="14" height="10" fill="'+AC.gold+'"/><rect x="220" y="122" width="50" height="22" rx="4" fill="#6b4a2e"/><path d="M220 126 L270 126" stroke="'+AC.gold+'" stroke-width="3"/>';
      return A(s,"Bottles of perfume and a small wooden box");
    },
    zt_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#8b5a30"/>';
      s+='<rect x="80" y="70" width="120" height="78" fill="#fffaf0"/><path d="M96 88 L184 88 M96 102 L184 102 M96 116 L184 116 M96 130 L160 130" stroke="#2f8f57" stroke-width="2"/><rect x="72" y="64" width="10" height="90" rx="5" fill="#efe2bf"/><rect x="198" y="64" width="10" height="90" rx="5" fill="#efe2bf"/>';
      s+='<path d="M230 150 L250 80" stroke="#5a3a20" stroke-width="3"/><path d="M250 80 L258 70 L256 84Z" fill="#2b2620"/><rect x="254" y="132" width="22" height="18" rx="4" fill="#2b2620"/>';
      return A(s,"A written scroll, a reed pen and an ink pot");
    },
    zt_sword:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(40,150,.8)+palm(80,152,.6);
      s+='<path d="M170 148 L170 50" stroke="#9aa3ad" stroke-width="7"/><path d="M166 50 L170 38 L174 50Z" fill="#9aa3ad"/><rect x="158" y="144" width="24" height="7" fill="#8b5a30"/><rect x="166" y="150" width="8" height="18" fill="#5a3a20"/>';
      return A(s,"A sword standing upright, as tall as a boy");
    },
    zt_tablet:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(270,40)+'<rect y="140" width="320" height="50" fill="#c9a36a"/>';
      s+='<path d="M120 146 L130 60 L200 60 L210 146Z" fill="#e6d3a8"/><path d="M140 80 L190 80 M140 94 L192 94 M138 108 L194 108 M136 122 L196 122" stroke="#5a3a20" stroke-width="2"/>';
      return A(s,"A wooden writing board covered in lines of writing");
    },
    zt_scrolls:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#8b5a30"/>';
      [[90,120,'#efe2bf'],[160,112,'#e6d3a8'],[230,120,'#f3e6c8']].forEach(function(r){s+='<rect x="'+(r[0]-30)+'" y="'+r[1]+'" width="60" height="22" rx="11" fill="'+r[2]+'"/><path d="M'+(r[0]-30)+' '+(r[1]+11)+' L'+(r[0]+30)+' '+(r[1]+11)+'" stroke="#c0392b" stroke-width="3"/>'});
      return A(s,"Rolled letters tied with red cord");
    },
    zt_pen:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="140" width="320" height="50" fill="#5a3f2a"/>';
      s+='<rect x="90" y="110" width="110" height="34" fill="#fffaf0"/><path d="M100 120 L190 120 M100 130 L170 130" stroke="#2f8f57" stroke-width="2"/><path d="M200 140 L240 96" stroke="#c9a36a" stroke-width="4"/><path d="M236 144 Q246 134 256 144Z" fill="#8b5a30"/><path d="M252 140 Q246 130 252 120 Q258 130 252 140Z" fill="'+AC.gold+'"/>';
      return A(s,"A page being written by lamplight at night, with a reed pen");
    },
    zt_saqifa:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(40,150,.8);
      [90,150,210,260].forEach(function(x){s+='<rect x="'+(x-5)+'" y="90" width="10" height="60" fill="#8b5a30"/>'});
      s+='<path d="M70 92 L280 92 L270 78 L80 78Z" fill="#a8865e"/><path d="M80 78 L270 78" stroke="#6b4a2e" stroke-width="4"/>';
      return A(s,"A shaded meeting place with a palm-frond roof on wooden posts");
    },
    zt_jabiya:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,36,.9)+'<path d="M0 120 L80 90 L160 116 L240 84 L320 110 L320 190 L0 190Z" fill="#9fb07a"/><rect y="150" width="320" height="40" fill="#b9c98a"/>';
      [[110,150],[150,146],[190,150],[230,148]].forEach(function(t){s+='<path d="M'+(t[0]-18)+' '+t[1]+' L'+t[0]+' '+(t[1]-26)+' L'+(t[0]+18)+' '+t[1]+'Z" fill="#fff6e0"/>'});
      return A(s,"Tents on the green land of al-Jabiya, near Damascus");
    },
    as_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(270,40)+'<rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>'+palm(40,144,.8);
      s+='<path d="M80 120 Q160 104 240 120 L240 134 Q160 118 80 134Z" fill="#2f8f57"/><path d="M80 146 Q160 130 240 146 L240 160 Q160 144 80 160Z" fill="#1d9a93"/>';
      return A(s,"Two cloth belts, one green and one blue");
    },
    as_horse:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(40,150,.8);
      s+='<path d="M120 150 L120 120 L200 120 L200 150Z" fill="#8b5a30"/><path d="M110 120 L210 120 L200 112 L120 112Z" fill="#a8865e"/><ellipse cx="250" cy="146" rx="30" ry="8" fill="#8a7a60"/>';
      [[240,140],[250,142],[260,139],[245,136]].forEach(function(d){s+='<ellipse cx="'+d[0]+'" cy="'+d[1]+'" rx="4" ry="3" fill="#6b3418"/>'});
      return A(s,"A horse's feeding trough and a dish of crushed date stones");
    },
    as_belt:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<path d="M0 150 L80 110 L150 140 L230 100 L320 140 L320 190 L0 190Z" fill="#4a3f36"/>';
      s+='<path d="M110 170 Q104 140 120 130 L150 130 Q166 140 160 170Z" fill="#a0693a"/><path d="M114 134 L156 134" stroke="#2f8f57" stroke-width="5"/><path d="M190 170 Q180 144 196 132 Q222 126 232 150 Q234 170 210 172Z" fill="#8b5a30"/><path d="M196 136 L228 136" stroke="#2f8f57" stroke-width="5"/>';
      return A(s,"A food bag and a water skin, each tied with half of a green belt, at night by the mountains");
    },
    as_stones:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect x="60" y="40" width="200" height="110" fill="#e6d3a8"/><rect y="150" width="320" height="40" fill="#c9a36a"/>';
      s+='<rect x="120" y="70" width="80" height="50" fill="#a8865e"/><path d="M124 116 Q160 84 196 116Z" fill="#c07a4a"/>';
      [[140,112],[156,108],[172,112],[164,116]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#9aa3ad"/>'});
      return A(s,"A small hole in the wall with pebbles half-hidden under a cloth");
    },
    as_kaaba:function(){
      var s='<rect width="320" height="190" fill="#b8a48a"/><rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+kaaba(160,150,1);
      s+='<path d="M0 120 L50 80 L100 110 L320 110" fill="none" stroke="#8a7a60" stroke-width="2"/>';
      return A(s,"The Ka'bah under a grey, dusty sky");
    },
    as_night:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<circle cx="240" cy="50" r="18" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#3a3428"/>';
      s+='<path d="M60 146 L60 110 L130 110 L130 146Z" fill="#6b5a44"/><rect x="86" y="124" width="18" height="22" fill="#2b2620"/>';
      return A(s,"A house in Makkah under the moon and stars");
    },
    tl_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(40,150,.8);
      s+='<circle cx="155" cy="112" r="44" fill="#8b5a30"/><circle cx="155" cy="112" r="32" fill="none" stroke="'+AC.gold+'" stroke-width="4"/><circle cx="155" cy="112" r="10" fill="'+AC.gold+'"/>';
      return A(s,"A round leather shield standing in the sand");
    },
    tl_busra:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+'<rect y="140" width="320" height="50" fill="#c9b58a"/>';
      s+='<rect x="180" y="70" width="110" height="74" fill="#3a3530"/><path d="M200 144 L200 110 Q220 90 240 110 L240 144Z" fill="#2b2620"/>';
      [[60,'#2f8f57'],[120,'#e8922a']].forEach(function(t){s+='<rect x="'+(t[0]+4)+'" y="110" width="5" height="34" fill="'+AC.brown+'"/><rect x="'+(t[0]+46)+'" y="110" width="5" height="34" fill="'+AC.brown+'"/><path d="M'+t[0]+' 112 L'+(t[0]+56)+' 112 L'+(t[0]+50)+' 98 L'+(t[0]+6)+' 98Z" fill="'+t[1]+'"/>'});
      return A(s,"Market stalls in front of the black stone walls of Busra");
    },
    tl_rope:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<path d="M0 140 L60 100 L110 130 L160 96 L220 126 L320 104 L320 190 L0 190Z" fill="#9b7b5e"/><rect y="156" width="320" height="34" fill="'+AC.sand+'"/>';
      s+='<path d="M80 160 Q120 140 160 160 T240 160" stroke="#a8864e" stroke-width="7" fill="none"/><circle cx="160" cy="160" r="9" fill="none" stroke="#8a6a3e" stroke-width="5"/>';
      return A(s,"A thick rope lying on the ground between the hills of al-Safa and al-Marwa");
    },
    tl_shield:function(){
      var s='<rect width="320" height="190" fill="#e7b98a"/>'+sunAt(250,110)+'<path d="M0 130 Q40 96 90 90 Q140 60 190 76 Q240 64 280 96 Q306 106 320 116 L320 190 L0 190Z" fill="#b5634a"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<ellipse cx="150" cy="160" rx="22" ry="10" fill="#8b5a30"/><path d="M180 168 L230 150 M190 172 L240 160" stroke="#5a3a20" stroke-width="3"/>';
      return A(s,"A battered shield and broken arrows below Mount Uhud at sunset");
    },
    tl_dishes:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(60,46)+'<rect y="140" width="320" height="50" fill="#c9a36a"/>';
      [[90,150],[160,154],[230,150]].forEach(function(b){s+='<ellipse cx="'+b[0]+'" cy="'+b[1]+'" rx="30" ry="8" fill="#8a7a60"/><ellipse cx="'+b[0]+'" cy="'+(b[1]-4)+'" rx="22" ry="6" fill="#d9dde3"/>'});
      [[70,128],[250,128]].forEach(function(p){s+='<path d="M'+(p[0]-12)+' '+(p[1]+14)+' Q'+(p[0]-14)+' '+(p[1]-6)+' '+p[0]+' '+(p[1]-8)+' Q'+(p[0]+14)+' '+(p[1]-6)+' '+(p[0]+12)+' '+(p[1]+14)+'Z" fill="#a0693a"/>'});
      return A(s,"Big bowls full of silver coins and money bags, ready to be shared out");
    },
    tl_field:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="110" width="320" height="80" fill="#9fb07a"/>'+palm(60,116,.8)+palm(110,118,.7)+palm(250,116,.8);
      s+='<path d="M0 150 L320 140 M0 170 L320 162" stroke="#7d8f55" stroke-width="3"/>';
      return A(s,"A green field with palm trees");
    },
    sl_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<path d="M0 130 L70 90 L140 120 L210 80 L320 116 L320 190 L0 190Z" fill="#a8b48a"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(260,154,.8);
      s+='<path d="M20 170 Q100 150 160 160 T300 150" stroke="#c9a36a" stroke-width="8" fill="none"/>';
      return A(s,"A long road winding from green hills to the palm trees of Arabia");
    },
    sl_fire:function(){
      var s='<rect width="320" height="190" fill="#3a2a2a"/><rect y="140" width="320" height="50" fill="#5a4030"/>';
      s+='<path d="M130 146 L190 146 L182 126 L138 126Z" fill="#8a7a60"/><path d="M160 126 Q136 100 152 70 Q156 92 166 86 Q162 66 176 52 Q184 90 172 126Z" fill="#e8922a"/><path d="M160 126 Q150 108 160 92 Q168 108 166 126Z" fill="'+AC.gold+'"/>';
      return A(s,"A fire burning in a stone bowl in a dark room");
    },
    sl_church:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,36,.9)+'<rect y="140" width="320" height="50" fill="#a8b48a"/>';
      s+='<rect x="130" y="84" width="80" height="60" fill="#d9cdb4"/><path d="M124 86 L170 60 L216 86Z" fill="#8b5a30"/><rect x="160" y="112" width="20" height="32" rx="10" fill="#6b4a2e"/><rect x="142" y="96" width="10" height="12" rx="5" fill="#6b4a2e"/><rect x="188" y="96" width="10" height="12" rx="5" fill="#6b4a2e"/>';
      [[60,140],[270,140]].forEach(function(t){s+='<rect x="'+(t[0]-3)+'" y="'+(t[1]-24)+'" width="6" height="26" fill="'+AC.brown+'"/><circle cx="'+t[0]+'" cy="'+(t[1]-30)+'" r="14" fill="#7d8f55"/>'});
      return A(s,"An old stone building among trees by a country road");
    },
    sl_jars:function(){
      var s='<rect width="320" height="190" fill="#e6d3a8"/><rect y="150" width="320" height="40" fill="#8b6a4a"/>';
      [70,100,130,160,190,220,250].forEach(function(x){s+='<path d="M'+(x-12)+' 152 Q'+(x-16)+' 124 '+(x-6)+' 112 L'+(x+6)+' 112 Q'+(x+16)+' 124 '+(x+12)+' 152Z" fill="#a0693a"/><circle cx="'+x+'" cy="112" r="5" fill="'+AC.gold+'"/>'});
      return A(s,"Seven large jars, full to the top with gold");
    },
    sl_road:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(270,46)+'<path d="M0 120 L60 90 L120 112 L200 80 L320 108 L320 190 L0 190Z" fill="#a8b48a"/>';
      s+='<path d="M160 190 Q140 160 170 140 T200 112" stroke="#d9bd80" stroke-width="10" fill="none"/>';
      [[60,140],[100,136],[250,138]].forEach(function(t){s+='<rect x="'+(t[0]-3)+'" y="'+(t[1]-24)+'" width="6" height="26" fill="'+AC.brown+'"/><circle cx="'+t[0]+'" cy="'+(t[1]-30)+'" r="14" fill="#7d8f55"/>'});
      return A(s,"A road winding through green land towards the hills");
    },
    sl_palms:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(160,36)+'<path d="M0 150 L40 120 L90 126 L90 160 L0 160Z" fill="#3a3530"/><path d="M230 160 L230 124 L280 118 L320 140 L320 160Z" fill="#3a3530"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(130,152,.8)+palm(160,150,.95)+palm(190,152,.75);
      return A(s,"Palm trees growing between two stretches of black volcanic stone");
    },
    sl_valley:function(){
      var s='<rect width="320" height="190" fill="#f3d9a8"/>'+sunAt(60,40)+'<path d="M0 110 L80 70 L120 120 L200 120 L240 70 L320 110 L320 190 L0 190Z" fill="#a8865e"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+=camel(160,152,.7);
      return A(s,"A camel resting in a valley between the mountains");
    },
    sl_palmtop:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="160" width="320" height="30" fill="'+AC.sand+'"/>';
      s+='<path d="M150 162 Q146 100 156 40" stroke="'+AC.brown+'" stroke-width="10" fill="none"/>';
      [[-60,-10],[-40,-30],[0,-38],[40,-30],[60,-10]].forEach(function(f){s+='<path d="M156 40 Q'+(156+f[0]/2)+' '+(40+f[1])+' '+(156+f[0])+' '+(46+f[1]/3)+'" stroke="#3f8f4f" stroke-width="7" fill="none"/>'});
      [[148,52],[160,54],[154,58]].forEach(function(d){s+='<ellipse cx="'+d[0]+'" cy="'+d[1]+'" rx="4" ry="6" fill="#c0392b"/>'});
      s+=palm(260,164,.6)+palm(60,164,.7);
      return A(s,"A tall palm tree heavy with dates");
    },
    sl_dates:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(250,60)+'<rect y="140" width="320" height="50" fill="#c9a36a"/>';
      s+='<ellipse cx="160" cy="150" rx="50" ry="10" fill="#8b5a30"/>';
      [[140,144],[152,140],[164,144],[176,140],[158,136],[146,150],[170,150]].forEach(function(d){s+='<ellipse cx="'+d[0]+'" cy="'+d[1]+'" rx="6" ry="4" fill="#6b3418"/>'});
      return A(s,"A plate of dates in the evening light");
    },
    sl_cloak:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>'+palm(40,144,.8)+palm(80,146,.6);
      s+='<ellipse cx="200" cy="146" rx="20" ry="6" fill="#a8865e"/><ellipse cx="240" cy="148" rx="20" ry="6" fill="#a8865e"/><ellipse cx="280" cy="146" rx="18" ry="6" fill="#a8865e"/>';
      return A(s,"The quiet burial ground of Baqi' in Madinah, under palm trees");
    },
    ad_cover:function(){
      var s='<rect width="320" height="190" fill="#f3d9a8"/>'+sunAt(270,40)+'<path d="M0 110 L80 70 L130 120 L190 120 L240 76 L320 110 L320 190 L0 190Z" fill="#a8865e"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<path d="M160 190 Q150 170 160 150 T170 120" stroke="#e6cfa0" stroke-width="10" fill="none"/>';
      return A(s,"A desert valley with a path leading out towards Makkah");
    },
    ad_valley:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<path d="M0 120 L80 80 L130 126 L190 126 L240 84 L320 120 L320 190 L0 190Z" fill="#4a3f36"/><rect y="156" width="320" height="34" fill="#6b5a44"/>';
      [[90,156],[130,158]].forEach(function(t){s+='<path d="M'+(t[0]-22)+' '+t[1]+' L'+t[0]+' '+(t[1]-26)+' L'+(t[0]+22)+' '+t[1]+'Z" fill="#2b2620"/>'});
      return A(s,"Dark tents in a desert valley under the stars");
    },
    ad_road:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+'<rect y="140" width="320" height="50" fill="'+AC.sand+'"/>';
      s+='<path d="M0 170 Q100 150 180 160 T320 140" stroke="#d9bd80" stroke-width="10" fill="none"/>'+kaaba(280,140,.5);
      return A(s,"A desert road leading towards Makkah far away");
    },
    ad_mosque:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<circle cx="250" cy="44" r="14" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#4a4258"/>'+kaaba(160,150,.8);
      s+='<path d="M60 160 L110 160 L104 152 L66 152Z" fill="#8b5a30"/>';
      return A(s,"The Ka'bah at night, with a traveller's mat laid out nearby");
    },
    ad_tents:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<path d="M0 120 L80 84 L140 116 L220 80 L320 116 L320 190 L0 190Z" fill="#a8865e"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      [[60,152],[110,154],[170,150],[230,154]].forEach(function(t){s+='<path d="M'+(t[0]-22)+' '+t[1]+' L'+t[0]+' '+(t[1]-28)+' L'+(t[0]+22)+' '+t[1]+'Z" fill="#6b4a2e"/>'});
      return A(s,"The tents of Ghifar in their desert valley");
    },
    ad_rabadha:function(){
      var s='<rect width="320" height="190" fill="#f3d9a8"/>'+sunAt(260,46)+'<rect y="130" width="320" height="60" fill="'+AC.sand2+'"/>'+palm(220,134,.7);
      s+='<rect x="110" y="104" width="60" height="30" fill="#c9a36a"/><rect x="130" y="114" width="16" height="20" fill="#6b4a2e"/>';
      return A(s,"A small, lonely house in the open desert at al-Rabadha");
    },
    ad_house:function(){
      var s='<rect width="320" height="190" fill="#e6d3a8"/><rect y="146" width="320" height="44" fill="#a8865e"/><rect x="60" y="40" width="200" height="110" fill="none" stroke="#8b6a4a" stroke-width="6"/>';
      s+='<rect x="140" y="150" width="40" height="6" fill="#8b6a4a"/>';
      return A(s,"An empty room with bare walls and nothing in it");
    },
    ad_dusk:function(){
      var s='<rect width="320" height="190" fill="#c9895a"/><circle cx="250" cy="48" r="13" fill="'+AC.gold+'"/><circle cx="256" cy="44" r="11" fill="#c9895a"/><rect y="140" width="320" height="50" fill="#7a5a40"/>';
      s+='<rect x="120" y="114" width="50" height="28" fill="#a8865e"/>';
      return A(s,"The desert of al-Rabadha at dusk, under a new moon");
    },
    um_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(160,120)+'<rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>';
      s+='<path d="M120 160 L120 60" stroke="#5a3a20" stroke-width="5"/><path d="M120 64 L176 74 L160 88 L176 102 L120 108Z" fill="#2f8f57"/><path d="M200 160 L260 120" stroke="#8b5a30" stroke-width="5"/>';
      return A(s,"A green banner and a walking stick at dawn");
    },
    um_dawn:function(){
      var s='<rect width="320" height="190" fill="#f3c98f"/>'+sunAt(160,130)+'<path d="M0 126 L50 84 L96 116 L150 76 L200 112 L250 80 L320 118 L320 190 L0 190Z" fill="#9b7b5e"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      return A(s,"Light rising over the mountains of Makkah");
    },
    um_kaaba:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+kaaba(200,150,.8);
      s+='<path d="M60 160 L120 160 L114 152 L66 152Z" fill="#b5634a"/><path d="M80 152 L70 120" stroke="#8b5a30" stroke-width="4"/>';
      return A(s,"A rug and a walking stick near the Ka'bah");
    },
    um_minaret:function(){
      var s='<rect width="320" height="190" fill="#f3c98f"/>'+sunAt(70,120)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(270,150,.8)+mosque(170,150,1);
      return A(s,"The mosque of Madinah at dawn, time for the adhan");
    },
    ah_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#8b5a30"/>';
      [[70,'#2f8f57'],[104,'#8b5a30'],[138,'#1d9a93'],[172,'#c0392b'],[206,'#e8922a']].forEach(function(b){s+='<rect x="'+b[0]+'" y="94" width="30" height="54" fill="'+b[1]+'"/><rect x="'+(b[0]+5)+'" y="102" width="20" height="4" fill="'+AC.gold+'"/>'});
      s+='<path d="M250 146 Q246 130 258 128 Q262 118 268 128 Q280 130 276 146Z" fill="#c9a36a"/><path d="M256 122 L258 114 L262 122 M266 122 L270 114 L272 122" fill="#c9a36a"/>';
      return A(s,"A row of books, with a small kitten sitting beside them");
    },
    ah_hills:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<path d="M0 120 L70 76 L130 110 L200 70 L320 108 L320 190 L0 190Z" fill="#8f9b6a"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      [[90,152],[130,154]].forEach(function(t){s+='<path d="M'+(t[0]-20)+' '+t[1]+' L'+t[0]+' '+(t[1]-24)+' L'+(t[0]+20)+' '+t[1]+'Z" fill="#6b4a2e"/>'});
      return A(s,"The green hills of the land of Daws, with a few tents");
    },
    ah_kitten:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(270,40)+'<rect y="140" width="320" height="50" fill="#c9a36a"/>';
      s+='<ellipse cx="160" cy="140" rx="26" ry="16" fill="#e8922a"/><circle cx="182" cy="124" r="13" fill="#e8922a"/><path d="M174 114 L176 102 L182 112 M184 112 L190 102 L190 116" fill="#e8922a"/><path d="M134 136 Q116 128 120 112" stroke="#e8922a" stroke-width="6" fill="none"/><circle cx="186" cy="122" r="1.8" fill="'+AC.ink+'" stroke="none"/>';
      return A(s,"A little orange kitten sitting in the sun");
    },
    ah_door:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect x="60" y="40" width="200" height="110" fill="#e6d3a8"/><rect y="150" width="320" height="40" fill="#c9a36a"/>';
      s+='<rect x="130" y="70" width="60" height="80" fill="#8b5a30"/><circle cx="180" cy="112" r="4" fill="'+AC.gold+'"/>';
      return A(s,"A closed wooden door to a room");
    },
    ah_sun:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/><circle cx="160" cy="80" r="40" fill="'+AC.gold+'" opacity=".25" stroke="none"/>'+sunAt(160,80)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(50,154,.8)+palm(280,154,.7);
      return A(s,"A bright sun shining over Madinah");
    },
    ah_milk:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#c9a36a"/>';
      s+='<path d="M130 100 L190 100 L182 146 L138 146Z" fill="#a0693a"/><ellipse cx="160" cy="100" rx="30" ry="6" fill="#fffdf6"/>';
      return A(s,"A wooden cup full of milk");
    },
    ah_camel:function(){
      var s='<rect width="320" height="190" fill="#f3d9a8"/>'+sunAt(60,40)+'<rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>'+camel(170,150,.9)+palm(290,150,.7);
      return A(s,"A loaded camel on the road");
    },
    ah_wood:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      [[120,140],[130,134],[140,140],[150,134],[160,140]].forEach(function(w){s+='<rect x="'+(w[0]-40)+'" y="'+(w[1]-4)+'" width="110" height="8" rx="4" fill="#8b5a30"/>'});
      s+='<path d="M90 150 Q130 120 190 150" stroke="#c9a36a" stroke-width="3" fill="none"/>';
      return A(s,"A bundle of firewood tied with rope");
    },
    ah_night:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<circle cx="240" cy="44" r="16" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#3a3428"/>';
      [[110,'#2f8f57'],[160,'#1d9a93'],[210,'#b5634a']].forEach(function(m){s+='<rect x="'+(m[0]-18)+'" y="150" width="36" height="16" rx="3" fill="'+m[1]+'"/>'});
      return A(s,"Three prayer mats in a dark room at night, under the moon");
    },
    ah_gold:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#b5634a"/>';
      s+='<rect x="110" y="110" width="100" height="34" rx="4" fill="#8b5a30"/><path d="M110 112 L210 112" stroke="'+AC.gold+'" stroke-width="3"/>';
      return A(s,"A closed wooden box");
    },
    ah_road:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="140" width="320" height="50" fill="'+AC.sand+'"/>'+palm(40,144,.8);
      s+='<path d="M60 190 L150 140 L170 140 L260 190Z" fill="'+AC.sand2+'"/>';
      return A(s,"A street in Madinah");
    },
    ah_dusk:function(){
      var s='<rect width="320" height="190" fill="#c9895a"/><circle cx="250" cy="48" r="13" fill="'+AC.gold+'"/><circle cx="256" cy="44" r="11" fill="#c9895a"/><rect y="140" width="320" height="50" fill="#7a5a40"/>';
      s+='<path d="M0 170 Q100 150 180 160 T320 140" stroke="#a8865e" stroke-width="8" fill="none"/>';
      return A(s,"A long road stretching away at dusk, under a new moon");
    },
    hd_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="146" width="320" height="44" fill="#3a3428"/>';
      s+='<rect x="130" y="100" width="60" height="48" rx="6" fill="#8b5a30"/><path d="M142 100 Q142 74 160 74 Q178 74 178 100" stroke="#9aa3ad" stroke-width="8" fill="none"/><circle cx="160" cy="122" r="6" fill="'+AC.gold+'"/>';
      return A(s,"A locked box at night: a secret kept safe");
    },
    hd_road:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="140" width="320" height="50" fill="'+AC.sand+'"/>'+palm(40,144,.8)+palm(80,146,.6);
      s+='<path d="M120 190 L180 140 L196 140 L240 190Z" fill="'+AC.sand2+'"/>';
      return A(s,"The road into Madinah among the palm trees");
    },
    hd_lock:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#8b5a30"/>';
      s+='<rect x="120" y="96" width="80" height="52" rx="6" fill="#a0693a"/><path d="M136 96 Q136 64 160 64 Q184 64 184 96" stroke="#9aa3ad" stroke-width="9" fill="none"/><circle cx="160" cy="118" r="7" fill="'+AC.gold+'"/><rect x="157" y="120" width="6" height="14" fill="'+AC.gold+'"/>';
      return A(s,"A strong padlock, closed tight");
    },
    hd_night:function(){
      var s='<rect width="320" height="190" fill="#0f1424"/><rect y="140" width="320" height="50" fill="#2a2a30"/>';
      s+='<path d="M0 60 Q60 50 100 64 M120 40 Q180 30 230 46 M200 80 Q250 70 310 84 M20 100 Q80 92 130 104" stroke="#3b4a6a" stroke-width="4" fill="none"/>';
      s+='<path d="M60 160 L260 160" stroke="#3a3428" stroke-width="16"/>';
      return A(s,"A freezing, windy night by the trench, darker than any other");
    },
    hd_tents:function(){
      var s='<rect width="320" height="190" fill="#0f1424"/><rect y="140" width="320" height="50" fill="#2a2a30"/>';
      [[60,146,-.3],[130,144,.2],[200,148,-.4],[270,146,.3]].forEach(function(t){s+='<path transform="rotate('+(t[2]*20)+' '+t[0]+' '+t[1]+')" d="M'+(t[0]-24)+' '+t[1]+' L'+t[0]+' '+(t[1]-30)+' L'+(t[0]+24)+' '+t[1]+'Z" fill="#4a4258"/>'});
      s+='<path d="M140 160 Q150 150 160 160" stroke="#5a4a3a" stroke-width="4" fill="none"/>';
      return A(s,"Tents blown crooked by the wind in a dark enemy camp, their fires out");
    },
    hd_dawn:function(){
      var s='<rect width="320" height="190" fill="#f3c98f"/>'+sunAt(160,62)+'<path d="M0 126 L60 96 L120 118 L190 90 L250 116 L320 100 L320 190 L0 190Z" fill="#8b7a62"/><rect y="150" width="320" height="40" fill="#6b5a44"/>';
      return A(s,"Dawn breaking over the hills");
    },
    tf_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<path d="M0 150 L90 104 L160 132 L240 96 L320 126 L320 190 L0 190Z" fill="#4a4258"/>';
      s+='<path d="M150 150 Q170 120 196 104" stroke="#8b5a30" stroke-width="5" fill="none"/><circle cx="198" cy="102" r="16" fill="#ffe9a0" opacity=".55"/><circle cx="198" cy="102" r="7" fill="#fff6c8"/>';
      return A(s,"A light shining on the end of a whip over the hills at night");
    },
    tf_cotton:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>';
      [[110,126],[150,120],[190,128],[230,122]].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="16" fill="#ffffff"/><circle cx="'+(c[0]+10)+'" cy="'+(c[1]-6)+'" r="11" fill="#ffffff"/>'});
      return A(s,"Soft balls of cotton");
    },
    tf_whip:function(){
      var s='<rect width="320" height="190" fill="#2a2f4a"/>'+stars(STARS)+'<path d="M0 170 L120 96 L200 120 L320 80 L320 190 L0 190Z" fill="#5a4a3a"/>';
      s+='<path d="M100 150 L150 104" stroke="#8b5a30" stroke-width="5"/><path d="M150 104 Q166 96 172 80" stroke="#6b4422" stroke-width="3" fill="none"/><circle cx="172" cy="78" r="18" fill="#ffe9a0" opacity=".55"/><circle cx="172" cy="78" r="8" fill="#fff6c8"/>';
      return A(s,"A whip with a light like a lamp at its end, on a mountain pass");
    },
    tf_spring:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/><path d="M0 130 L80 40 L150 110 L230 50 L320 130 L320 190 L0 190Z" fill="#9a8a72"/>';
      s+='<path d="M150 110 Q156 130 150 150" stroke="#6fb4d8" stroke-width="7" fill="none"/><ellipse cx="160" cy="164" rx="64" ry="14" fill="#6fb4d8"/>';
      return A(s,"Water running down from a mountain into a pool");
    },
    tf_tents:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,40)+'<rect y="140" width="320" height="50" fill="'+AC.sand+'"/>'+palm(30,146,.7)+palm(296,146,.7);
      [[80,146],[130,142],[180,146],[230,142]].forEach(function(t){s+='<path d="M'+(t[0]-22)+' '+t[1]+' L'+t[0]+' '+(t[1]-30)+' L'+(t[0]+22)+' '+t[1]+'Z" fill="'+AC.orange+'"/>'});
      return A(s,"A row of travellers' tents among palm trees");
    },
    tf_fire:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      s+='<rect x="130" y="130" width="60" height="16" fill="#8b5a30"/><path d="M134 132 Q140 90 160 70 Q156 100 172 96 Q170 112 186 132Z" fill="'+AC.orange+'"/><path d="M146 132 Q152 108 162 98 Q162 116 174 132Z" fill="'+AC.gold+'"/>';
      return A(s,"A fire burning on a pile of wood");
    },
    tf_bird:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(70,50,1)+cloud(250,40,.8)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<path d="M150 90 Q164 76 178 90 Q190 76 206 90 Q190 84 178 96 Q164 84 150 90Z" fill="#ffffff"/>';
      return A(s,"A white bird flying up into the sky");
    },
    th_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,38)+'<rect y="120" width="320" height="70" fill="#e8c35a"/>';
      for(var i=0;i<16;i++){var x=10+i*20;s+='<path d="M'+x+' 150 L'+x+' 118" stroke="#b8881c" stroke-width="2.5"/><ellipse cx="'+x+'" cy="114" rx="4" ry="9" fill="'+AC.gold+'"/>'}
      return A(s,"Fields of golden wheat in al-Yamamah");
    },
    th_pillar:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/><rect y="0" width="320" height="22" fill="#8b5a30"/>';
      [70,160,250].forEach(function(x){s+='<rect x="'+(x-9)+'" y="22" width="18" height="128" fill="'+AC.brown+'"/>'});
      s+='<path d="M151 96 Q160 104 169 96 M151 104 Q160 112 169 104" stroke="#c9a46a" stroke-width="4" fill="none"/>';
      return A(s,"Palm-trunk pillars in the mosque, with a rope round one of them");
    },
    th_wheat:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/><rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      [[90,146],[150,148],[210,146]].forEach(function(b){s+='<path d="M'+(b[0]-26)+' '+b[1]+' Q'+(b[0]-30)+' '+(b[1]-40)+' '+(b[0]-14)+' '+(b[1]-52)+' L'+(b[0]+14)+' '+(b[1]-52)+' Q'+(b[0]+30)+' '+(b[1]-40)+' '+(b[0]+26)+' '+b[1]+'Z" fill="#d8c08c"/><path d="M'+(b[0]-14)+' '+(b[1]-52)+' L'+(b[0]+14)+' '+(b[1]-52)+'" stroke="#8b5a30" stroke-width="4"/>'});
      for(var i=0;i<5;i++){var x=250+i*12;s+='<path d="M'+x+' 146 L'+x+' 110" stroke="#b8881c" stroke-width="2.5"/><ellipse cx="'+x+'" cy="106" rx="4" ry="9" fill="'+AC.gold+'"/>'}
      return A(s,"Sacks of wheat and stalks of grain");
    },
    th_letter:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="150" width="320" height="40" fill="#a0693a"/>';
      s+='<rect x="96" y="60" width="128" height="92" fill="#f2e2bd"/><path d="M110 82 L210 82 M110 98 L200 98 M110 114 L206 114 M110 130 L180 130" stroke="#8b7a62" stroke-width="3"/>';
      s+='<ellipse cx="250" cy="150" rx="26" ry="8" fill="#d8c08c"/><path d="M226 150 Q228 128 250 126 Q272 128 274 150" fill="#d8c08c"/>';
      return A(s,"A letter beside an empty food sack");
    },
    ay_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(270,152,.8);
      s+='<rect x="110" y="60" width="100" height="90" fill="#e2c895"/><rect x="104" y="100" width="112" height="7" fill="#a0693a"/><rect x="104" y="54" width="112" height="8" fill="#a0693a"/>';
      s+='<rect x="146" y="120" width="26" height="30" rx="4" fill="#8b5a30"/><rect x="128" y="72" width="18" height="16" fill="#8b5a30"/><rect x="176" y="72" width="18" height="16" fill="#8b5a30"/>';
      return A(s,"A house with two floors in Madinah");
    },
    ay_camel:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(280,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<rect x="190" y="70" width="96" height="78" fill="#e2c895"/><rect x="186" y="104" width="104" height="6" fill="#a0693a"/><rect x="226" y="118" width="22" height="30" rx="4" fill="#8b5a30"/>';
      s+=camel(110,160,.9);
      return A(s,"A camel by the door of a two-storey house");
    },
    ay_jar:function(){
      var s='<rect width="320" height="190" fill="#2a2f4a"/><rect y="140" width="320" height="50" fill="#8b5a30"/>';
      s+='<path d="M120 140 Q104 120 116 100 L132 96 L140 118 L126 140Z" fill="#c07a46"/><path d="M150 140 Q160 112 150 96 L170 92 Q186 116 176 140Z" fill="#c07a46"/>';
      s+='<ellipse cx="190" cy="150" rx="60" ry="8" fill="#6fb4d8"/><rect x="214" y="138" width="60" height="14" rx="4" fill="#8a3a4a"/>';
      return A(s,"A broken water jar and a blanket soaking up the water");
    },
    ay_walls:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(70,40,1)+'<rect y="140" width="320" height="50" fill="#5a8fb4"/>';
      s+='<rect x="140" y="60" width="180" height="80" fill="#b8a888"/>';
      for(var i=0;i<9;i++){s+='<rect x="'+(140+i*20)+'" y="50" width="12" height="12" fill="#b8a888"/>'}
      s+='<rect x="180" y="34" width="34" height="106" fill="#a89878"/><rect x="262" y="34" width="34" height="106" fill="#a89878"/>';
      s+='<path d="M20 150 Q60 144 100 150 Q140 156 180 150" stroke="#ffffff" stroke-width="3" fill="none"/>';
      return A(s,"Tall stone city walls beside the sea");
    },
    ik_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(70,40)+'<rect y="110" width="320" height="50" fill="#5a8fb4"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<path d="M196 118 L262 118 L252 132 L206 132Z" fill="#8b5a30"/><path d="M228 118 L228 70" stroke="#6b4422" stroke-width="3"/><path d="M230 72 L258 112 L230 112Z" fill="'+AC.cream+'"/>';
      s+='<path d="M20 126 Q50 120 80 126 M110 140 Q140 134 170 140" stroke="#ffffff" stroke-width="3" fill="none"/>';
      return A(s,"A small sailing boat at the seashore");
    },
    ik_hands:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(160,70)+'<path d="M0 140 L80 116 L160 132 L240 112 L320 132 L320 190 L0 190Z" fill="#a08a6a"/>';
      return A(s,"The sun shining warmly over the hills");
    },
    su_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,40)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(40,150,.8)+palm(280,150,.7);
      s+='<path d="M120 150 Q118 116 146 106 L176 106 Q204 116 200 150Z" fill="#d8c08c"/><path d="M146 106 L176 106" stroke="#8b5a30" stroke-width="4"/><circle cx="148" cy="134" r="7" fill="'+AC.gold+'"/><circle cx="166" cy="140" r="7" fill="'+AC.gold+'"/>';
      return A(s,"A bag of gold coins at the edge of a palm grove");
    },
    su_river:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="120" width="320" height="70" fill="'+AC.sand2+'"/><path d="M0 150 Q80 136 160 150 Q240 164 320 148 L320 176 Q240 190 160 176 Q80 162 0 176Z" fill="#6fb4d8"/>';
      s+=palm(60,126,.7)+palm(250,126,.7)+'<rect x="130" y="96" width="50" height="30" fill="#e2c895"/><rect x="148" y="108" width="12" height="18" fill="#8b5a30"/>';
      return A(s,"A village house by a river in Iraq");
    },
    su_road:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(250,60)+'<path d="M0 130 L70 100 L140 124 L210 96 L320 128 L320 190 L0 190Z" fill="#b89a70"/>';
      s+='<path d="M130 190 L170 130 L184 130 L210 190Z" fill="'+AC.sand+'"/>';
      return A(s,"A long road through the hills towards the south");
    },
    su_quba:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>'+palm(270,150,.8)+palm(30,150,.6);
      s+=mosque(160,150,1);
      return A(s,"A small mosque among palm trees at Quba");
    },
    dd_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#a0693a"/>';
      s+='<rect x="110" y="70" width="100" height="76" fill="#e2c895"/><rect x="104" y="64" width="112" height="10" fill="#8b5a30"/>';
      s+='<path d="M130 146 L130 100 Q160 80 190 100 L190 146" fill="#8b7a62"/><rect x="150" y="110" width="20" height="36" fill="#6b4422"/>';
      s+='<rect x="40" y="96" width="44" height="50" fill="#b8a888"/><rect x="236" y="96" width="44" height="50" fill="#b8a888"/>';
      return A(s,"A plain house beside the walls of Damascus");
    },
    dd_shop:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<rect x="70" y="70" width="180" height="76" fill="#e2c895"/><path d="M60 70 L260 70 L248 50 L72 50Z" fill="'+AC.orange+'"/>';
      s+='<rect x="90" y="96" width="30" height="40" fill="#8a3a4a"/><rect x="130" y="96" width="30" height="40" fill="'+AC.teal+'"/><rect x="170" y="96" width="30" height="40" fill="'+AC.gold+'"/><rect x="210" y="104" width="24" height="32" fill="#c9a46a"/>';
      return A(s,"A shop with rolls of silk cloth and jars of perfume");
    },
    dd_axe:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#8b5a30"/>';
      s+='<path d="M110 160 L140 150 L146 158 L116 168Z M170 166 L196 154 L204 162 L178 172Z M220 158 L240 150 L246 160 L226 166Z" fill="#c9a46a"/>';
      s+='<path d="M60 150 L130 110" stroke="#6b4422" stroke-width="7"/><path d="M122 104 Q146 96 144 120 L130 116Z" fill="#9aa3ad"/>';
      return A(s,"An axe and pieces of broken wood on the floor");
    },
    dd_hill:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(250,40,.9)+'<path d="M0 190 L0 150 L120 60 L170 40 L220 70 L320 150 L320 190Z" fill="#9a8a72"/>';
      s+='<path d="M60 190 Q100 160 90 140 Q120 120 130 100 Q150 80 168 46" stroke="'+AC.sand+'" stroke-width="8" fill="none"/>';
      return A(s,"A narrow path climbing up a steep mountain");
    },
    dd_well:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<ellipse cx="160" cy="120" rx="50" ry="14" fill="#3a3428"/><path d="M110 120 L110 156 Q160 172 210 156 L210 120" fill="#b8a888"/><path d="M118 120 L118 60 M202 120 L202 60 M112 60 L208 60" stroke="#8b5a30" stroke-width="6"/><path d="M160 60 L160 110" stroke="#c9a46a" stroke-width="3"/><rect x="150" y="104" width="20" height="14" fill="#8b5a30"/>';
      return A(s,"A stone well with a rope and bucket");
    },
    dd_pillow:function(){
      var s='<rect width="320" height="190" fill="#1a1d2a"/><rect y="140" width="320" height="50" fill="#2a2620"/>';
      for(var i=0;i<26;i++){s+='<circle cx="'+(80+(i*37)%170)+'" cy="'+(146+(i*13)%22)+'" r="3.5" fill="#55504a"/>'}
      s+='<rect x="60" y="128" width="50" height="18" rx="6" fill="#6b4a3a"/><path d="M110 140 L250 140" stroke="#4a4a5a" stroke-width="4"/>';
      return A(s,"A dark room with a bed of pebbles and a saddle-blanket for a pillow");
    },
    dd_palace:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<rect x="70" y="80" width="180" height="70" fill="#f2e6c8"/><path d="M130 80 Q160 40 190 80Z" fill="'+AC.gold+'"/><rect x="58" y="60" width="22" height="90" fill="#efe0bc"/><rect x="240" y="60" width="22" height="90" fill="#efe0bc"/>';
      [100,140,180,220].forEach(function(x){s+='<path d="M'+(x-10)+' 150 L'+(x-10)+' 112 Q'+x+' 98 '+(x+10)+' 112 L'+(x+10)+' 150Z" fill="'+AC.teal+'"/>'});
      return A(s,"A shining palace with golden domes");
    },
    dd_tent:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="120" width="320" height="70" fill="#6fbf73"/>';
      s+='<path d="M110 150 Q110 80 160 76 Q210 80 210 150Z" fill="#b98550"/><rect x="150" y="120" width="20" height="30" fill="#6b4422"/>';
      [[60,150],[250,146],[90,166],[230,168]].forEach(function(p){s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="14" ry="8" fill="#ffffff"/>'});
      return A(s,"A great leather dome in a wide green meadow, with sheep resting around it");
    },
    uz_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<path d="M160 150 L160 40" stroke="#6b4422" stroke-width="5"/><path d="M162 44 Q200 36 236 50 Q200 62 162 80Z" fill="'+AC.green+'"/>';
      [[80,150],[240,150]].forEach(function(t){s+='<path d="M'+(t[0]-26)+' '+t[1]+' L'+t[0]+' '+(t[1]-32)+' L'+(t[0]+26)+' '+t[1]+'Z" fill="'+AC.cream+'"/>'});
      return A(s,"A green banner on a pole above an army's tents");
    },
    us_valley:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><path d="M0 60 L90 130 L0 190Z M320 60 L230 130 L320 190Z" fill="#8b7a62"/><path d="M90 130 L230 130 L320 190 L0 190Z" fill="'+AC.sand2+'"/>';
      s+='<path d="M140 190 L156 132 L164 132 L180 190Z" fill="'+AC.sand+'"/>';
      return A(s,"A narrow valley between steep hills");
    },
    kh_cover:function(){
      var s='<rect width="320" height="190" fill="#5a4a3a"/><rect y="146" width="320" height="44" fill="#3a3428"/>';
      s+='<path d="M120 146 L130 120 L190 120 L200 146Z" fill="#4a4a52"/><rect x="110" y="104" width="100" height="18" rx="4" fill="#6a6a74"/><path d="M210 106 L240 112 L210 118Z" fill="#6a6a74"/>';
      s+='<path d="M60 40 L64 130" stroke="#c9ced6" stroke-width="5"/><rect x="54" y="128" width="20" height="5" fill="'+AC.gold+'"/><path d="M262 40 L258 130" stroke="#c9ced6" stroke-width="5"/><rect x="248" y="128" width="20" height="5" fill="'+AC.gold+'"/>';
      return A(s,"A blacksmith's anvil with two swords on the wall");
    },
    kh_forge:function(){
      var s='<rect width="320" height="190" fill="#3a3028"/><rect y="146" width="320" height="44" fill="#2a2420"/>';
      s+='<rect x="100" y="110" width="120" height="40" fill="#6b5a4a"/><path d="M120 112 Q140 70 160 96 Q170 66 196 112Z" fill="'+AC.orange+'"/><path d="M140 112 Q156 90 166 104 Q174 92 180 112Z" fill="'+AC.gold+'"/>';
      s+='<path d="M220 120 L280 96" stroke="#9aa3ad" stroke-width="5"/><path d="M220 120 L232 116" stroke="#e8622a" stroke-width="6"/>';
      return A(s,"A blacksmith's fire with a glowing iron rod");
    },
    kh_sun:function(){
      var s='<rect width="320" height="190" fill="#f6d38a"/>'+sunAt(160,50)+'<rect y="130" width="320" height="60" fill="'+AC.sand2+'"/>';
      [[60,150],[100,160],[220,154],[260,164],[180,170]].forEach(function(p){s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="16" ry="9" fill="#a08a6a"/>'});
      return A(s,"Hot stones lying in the blazing midday sun");
    },
    kh_box:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#a0693a"/>';
      s+='<rect x="110" y="104" width="100" height="46" fill="#8b5a30"/><path d="M110 104 L120 70 L220 70 L210 104Z" fill="#a0693a"/>';
      [[130,100],[150,96],[170,100],[190,96],[140,90],[180,90]].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="8" fill="'+AC.gold+'"/>'});
      return A(s,"An open box of coins with no lock");
    },
    sa_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="150" width="320" height="40" fill="#a0693a"/>';
      s+='<path d="M140 150 L160 120 L180 150Z" fill="#8b5a30"/><path d="M96 124 Q128 108 160 120 Q192 108 224 124 L224 128 Q192 114 160 126 Q128 114 96 128Z" fill="#f2e2bd"/>';
      s+='<path d="M104 120 L150 114 M104 114 L150 108 M170 114 L216 120 M170 108 L216 114" stroke="#8b7a62" stroke-width="2"/>';
      return A(s,"An open book resting on a wooden stand");
    },
    sa_garden:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="#9bc47a"/>'+palm(50,150,.8)+palm(110,148,.9)+palm(170,150,.75)+palm(230,148,.9)+palm(290,150,.7);
      return A(s,"A garden of date palms in Madinah");
    },
    sa_pillar:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(70,40,1)+'<rect y="140" width="320" height="50" fill="#6fbf73"/>';
      s+='<rect x="154" y="16" width="12" height="134" fill="#8a8f98"/><circle cx="160" cy="14" r="10" fill="none" stroke="'+AC.gold+'" stroke-width="5"/>';
      s+='<path d="M0 190 L60 140 L80 140 L40 190Z" fill="#c9a46a"/><path d="M320 190 L260 140 L240 140 L280 190Z" fill="#e8d6a8"/>';
      [[90,150],[220,156],[120,170],[250,174]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#f6c431"/>'});
      return A(s,"A tall iron pillar in a green garden, with a golden ring at the top");
    },
    sq_cover:function(){
      var s='<rect width="320" height="190" fill="#2a2f4a"/><rect y="140" width="320" height="50" fill="#5a2a3a"/>';
      s+='<ellipse cx="120" cy="128" rx="34" ry="14" fill="none" stroke="'+AC.gold+'" stroke-width="9"/><ellipse cx="200" cy="128" rx="34" ry="14" fill="none" stroke="'+AC.gold+'" stroke-width="9"/>';
      [[96,122],[144,122],[176,122],[224,122]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" fill="#e04a5a"/>'});
      return A(s,"Two golden bracelets set with jewels");
    },
    sq_cave:function(){
      var s='<rect width="320" height="190" fill="#2a2f4a"/>'+stars(STARS)+'<path d="M0 190 L0 110 Q80 50 160 60 Q250 50 320 110 L320 190Z" fill="#6b5a4a"/>';
      s+='<path d="M120 190 Q120 120 160 116 Q200 120 200 190Z" fill="#1a1612"/>';
      s+='<path d="M132 130 L188 170 M188 130 L132 170 M160 122 L160 176 M126 150 L194 150" stroke="#d8d8e0" stroke-width="1.5"/><circle cx="160" cy="150" r="10" fill="none" stroke="#d8d8e0" stroke-width="1.5"/><circle cx="160" cy="150" r="20" fill="none" stroke="#d8d8e0" stroke-width="1.5"/>';
      return A(s,"The mouth of a cave at night, with a spider's web across it");
    },
    sq_sand:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,40)+'<rect y="130" width="320" height="60" fill="'+AC.sand+'"/>';
      s+='<ellipse cx="160" cy="146" rx="60" ry="12" fill="'+AC.sand2+'"/><path d="M130 136 Q120 100 140 80 Q150 100 160 76 Q170 100 180 82 Q196 104 186 136" fill="#d8d8d8" opacity=".75"/>';
      return A(s,"Desert sand with a cloud of smoke rising from it");
    },
    sq_bone:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      s+='<path d="M90 120 Q80 100 100 100 L220 96 Q240 96 232 116 Q240 136 220 136 L100 140 Q80 140 90 120Z" fill="#f2ead8"/><path d="M110 112 L210 108 M110 122 L200 118" stroke="#8b7a62" stroke-width="3"/>';
      return A(s,"A flat piece of bone with writing on it");
    },
    sq_crown:function(){
      var s='<rect width="320" height="190" fill="#2a2f4a"/><rect y="146" width="320" height="44" fill="#5a2a3a"/>';
      s+='<path d="M110 140 L110 90 L136 112 L160 76 L184 112 L210 90 L210 140Z" fill="'+AC.gold+'"/>';
      [[136,126],[160,124],[184,126]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="6" fill="#e04a5a"/>'});
      [[110,88],[160,74],[210,88]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#ffffff"/>'});
      s+='<ellipse cx="66" cy="156" rx="24" ry="9" fill="none" stroke="'+AC.gold+'" stroke-width="7"/><ellipse cx="254" cy="156" rx="24" ry="9" fill="none" stroke="'+AC.gold+'" stroke-width="7"/>';
      return A(s,"A golden crown set with jewels, between two golden bracelets");
    },
    hf_cover:function(){
      var s='<rect width="320" height="190" fill="#2a2f4a"/><rect y="146" width="320" height="44" fill="#5a2a3a"/>';
      s+='<rect x="100" y="70" width="120" height="76" fill="#f2e2bd"/><path d="M114 90 L206 90 M114 106 L196 106 M114 122 L200 122" stroke="#8b7a62" stroke-width="3"/><circle cx="200" cy="134" r="9" fill="#a03030"/>';
      s+='<path d="M60 150 L60 116 L70 128 L80 110 L90 128 L100 116 L100 150Z" fill="'+AC.gold+'" transform="translate(-30 -10)"/>';
      return A(s,"A letter with a red seal, beside a golden crown");
    },
    hf_court:function(){
      var s='<rect width="320" height="190" fill="#f2e6c8"/><rect y="150" width="320" height="40" fill="#8a3a4a"/>';
      [40,110,210,280].forEach(function(x){s+='<rect x="'+(x-8)+'" y="20" width="16" height="130" fill="#d9c08a"/>'});
      s+='<rect x="130" y="86" width="60" height="64" rx="6" fill="'+AC.gold+'"/><rect x="138" y="70" width="44" height="22" rx="4" fill="#b8881c"/><rect x="60" y="160" width="200" height="16" fill="#c06a3a"/>';
      return A(s,"A grand royal hall with a golden throne");
    },
    hf_pot:function(){
      var s='<rect width="320" height="190" fill="#3a3028"/><rect y="150" width="320" height="40" fill="#2a2420"/>';
      s+='<path d="M120 150 Q130 120 160 110 Q190 120 200 150Z" fill="'+AC.orange+'"/><path d="M100 112 Q100 70 160 66 Q220 70 220 112Z" fill="#4a4a52"/><rect x="96" y="104" width="128" height="10" rx="5" fill="#5a5a64"/>';
      s+='<path d="M140 60 Q134 46 142 36 M170 60 Q164 46 172 34" stroke="#cfcfcf" stroke-width="3" fill="none"/>';
      return A(s,"A huge iron pot steaming over a fire");
    },
    uw_sword:function(){
      var s='<rect width="320" height="190" fill="#2a2f4a"/><rect y="150" width="320" height="40" fill="#3a3428"/>';
      s+='<path d="M90 140 L230 60" stroke="#c9ced6" stroke-width="8" stroke-linecap="round"/><path d="M96 126 L112 154" stroke="'+AC.gold+'" stroke-width="7"/><path d="M80 150 L100 140" stroke="#6b4422" stroke-width="8"/>';
      s+='<path d="M200 78 L230 60" stroke="#5aa05a" stroke-width="5"/><circle cx="214" cy="84" r="3" fill="#5aa05a"/><circle cx="206" cy="94" r="2.5" fill="#5aa05a"/>';
      return A(s,"A sharp sword dripping with green poison");
    },
    br_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<path d="M110 150 L150 70 M210 150 L170 70 M160 150 L160 66" stroke="#6b4422" stroke-width="5"/><ellipse cx="160" cy="66" rx="40" ry="12" fill="#a0693a"/><ellipse cx="160" cy="62" rx="30" ry="7" fill="#c9a46a"/>';
      return A(s,"A shield lifted high on spears");
    },
    br_wall:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(60,36,.9)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<rect x="30" y="60" width="260" height="90" fill="#b8a888"/><rect x="140" y="96" width="40" height="54" fill="#6b4422"/>'+palm(80,62,.6)+palm(240,62,.6)+palm(160,58,.5);
      return A(s,"A garden behind tall walls, with a closed gate");
    },
    br_shield:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<rect x="0" y="70" width="320" height="80" fill="#b8a888"/><path d="M100 26 Q160 0 220 30" stroke="#8b5a30" stroke-width="2" fill="none" stroke-dasharray="6 6"/><ellipse cx="226" cy="40" rx="22" ry="8" fill="#a0693a"/>';
      return A(s,"A shield flying over a high garden wall");
    },
    br_fort:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<rect x="70" y="30" width="180" height="120" fill="#a89878"/>';
      for(var i=0;i<9;i++){s+='<rect x="'+(70+i*20)+'" y="20" width="12" height="12" fill="#a89878"/>'}
      s+='<path d="M120 32 L120 110 M200 32 L200 96" stroke="#55555c" stroke-width="3" stroke-dasharray="5 3"/><path d="M114 110 Q120 124 128 114 M194 96 Q200 110 208 100" stroke="#e8622a" stroke-width="4" fill="none"/>';
      return A(s,"A high fortress wall with glowing iron hooks hanging on chains");
    },
    aj_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,40)+'<rect y="146" width="320" height="44" fill="#6fbf73"/>';
      s+='<path d="M130 150 L150 50 Q156 40 166 48" stroke="#8b5a30" stroke-width="7" fill="none" stroke-linecap="round"/>';
      [[60,150],[220,156],[260,148]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="6" fill="#f6c431"/>'});
      return A(s,"An old man's walking stick in a green meadow");
    },
    aj_house:function(){
      var s='<rect width="320" height="190" fill="#2a2f4a"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>'+palm(270,152,.8);
      s+='<rect x="80" y="80" width="150" height="70" fill="#e2c895"/><rect x="74" y="74" width="162" height="8" fill="#a0693a"/><rect x="142" y="110" width="26" height="40" rx="4" fill="#6b4422"/><rect x="100" y="96" width="18" height="16" fill="#f6c431"/>';
      return A(s,"A house in Madinah at night, with a lamp in the window");
    },
    ai_cover:function(){
      var s='<rect width="320" height="190" fill="#2a2f4a"/>'+stars(STARS)+'<rect y="146" width="320" height="44" fill="#5a4a3a"/>';
      s+='<path d="M130 146 Q140 110 160 100 Q160 120 176 116 Q186 130 190 146Z" fill="'+AC.orange+'"/><path d="M108 110 Q108 80 160 78 Q212 80 212 110Z" fill="#4a4a52" transform="translate(0 -14)"/>';
      s+='<path d="M120 60 Q114 46 122 36 M160 58 Q154 44 162 32 M200 60 Q194 46 202 36" stroke="#cfcfcf" stroke-width="3" fill="none"/>';
      return A(s,"A big cooking pot over a fire at night, ready to feed guests");
    },
    ai_camels:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+=camel(110,160,.7)+camel(220,160,.7);
      return A(s,"Two camels tied up and ready for a journey");
    },
    ai_cushion:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#c9a46a"/>';
      s+='<rect x="110" y="124" width="100" height="26" rx="12" fill="#8b5a30"/><path d="M118 132 L202 132" stroke="#6b4422" stroke-width="2" stroke-dasharray="4 4"/>';
      return A(s,"A simple leather cushion on a bare floor");
    },
    ai_white:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      [[40,90,60],[110,70,80],[200,80,70]].forEach(function(b){s+='<rect x="'+b[0]+'" y="'+b[1]+'" width="'+b[2]+'" height="'+(150-b[1])+'" fill="#ffffff"/><path d="M'+(b[0]+10)+' 150 L'+(b[0]+10)+' '+(b[1]+30)+' Q'+(b[0]+b[2]/2)+' '+(b[1]+14)+' '+(b[0]+b[2]-10)+' '+(b[1]+30)+' L'+(b[0]+b[2]-10)+' 150Z" fill="#d8dde6"/>'});
      return A(s,"White palaces in a far-off land");
    },
    at_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="#9bc47a"/>'+palm(50,150,.8)+palm(120,148,.9)+palm(250,150,.85);
      s+='<path d="M170 150 Q176 120 190 110 Q204 120 210 150" fill="none" stroke="#6b4a2a" stroke-width="4"/>';
      [[180,118],[196,116],[188,128],[200,130]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#7a3a8a"/>'});
      return A(s,"A garden of palm trees and grapevines");
    },
    at_bird:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(260,40,.8)+'<rect y="150" width="320" height="40" fill="#9bc47a"/>';
      s+='<path d="M40 90 Q160 70 290 96" stroke="#6b4a2a" stroke-width="7" fill="none"/><ellipse cx="80" cy="74" rx="14" ry="6" fill="'+AC.green+'"/><ellipse cx="250" cy="80" rx="14" ry="6" fill="'+AC.green+'"/>';
      s+='<ellipse cx="166" cy="70" rx="18" ry="12" fill="#3fbf5a"/><circle cx="182" cy="62" r="8" fill="#3fbf5a"/><path d="M189 61 L198 64 L189 66Z" fill="#d03a2a"/><circle cx="184" cy="60" r="1.6" fill="'+AC.ink+'"/><path d="M160 82 L158 90 M170 82 L172 90" stroke="#e8922a" stroke-width="3"/>';
      return A(s,"A green bird with a red beak on a branch");
    },
    at_island:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="110" width="320" height="80" fill="#5a8fb4"/>';
      s+='<ellipse cx="230" cy="120" rx="60" ry="14" fill="'+AC.sand+'"/>'+palm(230,118,.6);
      s+='<path d="M60 130 L120 130 L112 142 L68 142Z" fill="#8b5a30"/><path d="M90 130 L90 90" stroke="#6b4422" stroke-width="3"/><path d="M92 92 L114 126 L92 126Z" fill="'+AC.cream+'"/>';
      return A(s,"A ship near a small island in the middle of the sea");
    },
    hk_house:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<path d="M0 100 L60 60 L110 90 L170 50 L240 86 L320 60 L320 150 L0 150Z" fill="#a08a6a"/>';
      s+='<rect x="100" y="84" width="120" height="66" fill="#e2c895"/><rect x="94" y="78" width="132" height="8" fill="#a0693a"/><path d="M146 150 L146 112 L174 112 L174 150Z" fill="#2a2420"/><path d="M174 112 L190 118 L190 150 L174 150Z" fill="#8b5a30"/>';
      return A(s,"A house in Makkah with its door open in welcome");
    },
    rb_door:function(){
      var s='<rect width="320" height="190" fill="#2a2f4a"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<rect x="90" y="60" width="140" height="90" fill="#c9b08a"/><rect x="140" y="92" width="40" height="58" rx="4" fill="#6b4422"/><rect x="128" y="146" width="64" height="8" fill="#a08a6a"/><circle cx="210" cy="84" r="8" fill="#f6c431"/>';
      return A(s,"A doorstep under the night sky, with a lamp burning");
    },
    rb_basket:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#c9a46a"/>';
      s+='<path d="M90 146 L100 104 L170 104 L180 146Z" fill="#b8862a"/><path d="M96 120 L174 120 M94 134 L176 134" stroke="#8b5a30" stroke-width="2"/>';
      for(var i=0;i<12;i++){s+='<ellipse cx="'+(108+i*5)+'" cy="'+(100-(i%3)*3)+'" rx="3" ry="2" fill="#e8d6a8"/>'}
      s+='<ellipse cx="240" cy="124" rx="30" ry="20" fill="#ffffff"/><circle cx="268" cy="112" r="10" fill="#f2f2f2"/><path d="M222 140 L222 150 M236 142 L236 152 M250 142 L250 152 M262 140 L262 150" stroke="#555" stroke-width="3"/>';
      return A(s,"A palm-leaf basket of barley beside a woolly ram");
    },
    sf_fort:function(){
      var s='<rect width="320" height="190" fill="#3a3f5a"/>'+stars(STARS)+'<path d="M0 150 L320 150 L320 190 L0 190Z" fill="'+AC.sand2+'"/><rect x="0" y="140" width="320" height="14" fill="#f3c98f" opacity=".5"/>';
      s+='<rect x="110" y="50" width="100" height="100" fill="#a89878"/>';
      for(var i=0;i<5;i++){s+='<rect x="'+(110+i*21)+'" y="40" width="14" height="12" fill="#a89878"/>'}
      s+='<rect x="146" y="110" width="28" height="40" fill="#6b4422"/><rect x="134" y="70" width="12" height="16" fill="#2a2420"/><rect x="174" y="70" width="12" height="16" fill="#2a2420"/>';
      return A(s,"A strong stone fort in the dark before dawn");
    },
    tq_pot:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      s+='<path d="M40 146 L80 100 L120 146Z" fill="'+AC.cream+'"/><path d="M200 146 Q200 106 240 104 Q280 106 280 146Z" fill="#4a4a52"/><path d="M196 100 Q240 80 284 100 L280 110 Q240 94 200 110Z" fill="#8b5a30"/><rect x="226" y="86" width="28" height="10" rx="4" fill="#6b4422"/>';
      return A(s,"A cooking pot by a tent, with a camel saddle on top");
    },
    tq_shroud:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="146" width="320" height="44" fill="#c9a46a"/>';
      s+='<rect x="96" y="110" width="128" height="36" rx="6" fill="#ffffff"/><path d="M96 124 L224 124" stroke="#e0dcd0" stroke-width="3"/><rect x="236" y="118" width="16" height="28" rx="3" fill="#a07850"/><rect x="240" y="110" width="8" height="10" fill="#6b4422"/>';
      return A(s,"A folded white cloth and a small bottle of perfume");
    },
    si_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<rect x="110" y="90" width="100" height="60" fill="#c9a46a"/><rect x="104" y="84" width="112" height="8" fill="#8b5a30"/><rect x="148" y="112" width="24" height="38" fill="#6b4422"/><rect x="182" y="66" width="12" height="20" fill="#9a8a72"/>';
      return A(s,"A small plain house with a cold chimney");
    },
    si_homs:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(70,40,1)+'<rect y="146" width="320" height="44" fill="#9bc47a"/><path d="M0 176 Q160 160 320 178" stroke="#6fb4d8" stroke-width="10" fill="none"/>';
      [[60,90,50],[120,76,60],[190,96,44],[244,84,56]].forEach(function(b){s+='<rect x="'+b[0]+'" y="'+b[1]+'" width="'+b[2]+'" height="'+(146-b[1])+'" fill="#d8c8a8"/>'});
      return A(s,"The town of Homs beside a river");
    },
    si_dough:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="140" width="320" height="50" fill="#c9a46a"/>';
      s+='<path d="M90 140 Q90 112 160 110 Q230 112 230 140Z" fill="#8b5a30"/><ellipse cx="160" cy="112" rx="56" ry="12" fill="#f2e6c8"/><ellipse cx="160" cy="108" rx="40" ry="10" fill="#fbf2dc"/>';
      return A(s,"A wooden bowl of bread dough");
    },
    zk_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<g transform="translate(150 150)"><rect x="-34" y="-30" width="8" height="30" fill="#5a3a20"/><rect x="-20" y="-30" width="8" height="30" fill="#6b4422"/><rect x="18" y="-30" width="8" height="30" fill="#5a3a20"/><rect x="32" y="-30" width="8" height="30" fill="#6b4422"/><ellipse cx="2" cy="-40" rx="44" ry="18" fill="#6b4422"/><path d="M36 -48 Q52 -80 70 -84 L78 -72 Q60 -66 50 -40Z" fill="#6b4422"/><path d="M40 -66 Q46 -84 62 -88" stroke="#2a2420" stroke-width="6" fill="none"/><path d="M-40 -46 Q-60 -40 -58 -16" stroke="#2a2420" stroke-width="6" fill="none"/></g>';
      return A(s,"A fine brown horse standing in the desert");
    },
    zk_tent:function(){
      var s='<rect width="320" height="190" fill="#3a3f5a"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<path d="M90 150 Q90 86 160 82 Q230 86 230 150Z" fill="#8b5a30"/><rect x="146" y="118" width="28" height="32" fill="#2a2420"/>'+camel(60,170,.5)+camel(270,172,.5);
      return A(s,"A great leather tent at night, with camels resting nearby");
    },
    zk_bow:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<path d="M40 150 Q40 110 70 100 L250 100 Q280 110 280 150" stroke="#8b5a30" stroke-width="5" fill="none"/>';
      [110,160,210].forEach(function(x){s+='<circle cx="'+x+'" cy="100" r="9" fill="#a0693a"/><path d="M'+x+' 100 L'+(x-30)+' 60" stroke="#6b4422" stroke-width="3"/><path d="M'+(x-34)+' 56 L'+(x-26)+' 54 L'+(x-30)+' 64Z" fill="#c9ced6"/>'});
      return A(s,"Three arrows stuck in three knots of a rope");
    },
    mj_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="140" width="320" height="50" fill="#9bc47a"/><path d="M0 172 Q160 150 320 174" stroke="#5a8fb4" stroke-width="14" fill="none"/>';
      s+='<path d="M80 140 L110 92 L230 92 L260 140Z" fill="#b8a888"/><rect x="100" y="60" width="140" height="36" fill="#a89878"/>';
      for(var i=0;i<7;i++){s+='<rect x="'+(100+i*21)+'" y="50" width="12" height="12" fill="#a89878"/>'}
      return A(s,"A walled city on a hill beside a river");
    },
    mj_tunnel:function(){
      var s='<rect width="320" height="190" fill="#2a2420"/>';
      s+='<path d="M0 40 Q160 10 320 40 L320 150 Q160 180 0 150Z" fill="#5a4a3a"/><path d="M20 60 Q160 34 300 60 L300 136 Q160 160 20 136Z" fill="#1a1612"/><path d="M20 112 Q160 96 300 112 L300 136 Q160 160 20 136Z" fill="#3b6a8a"/><path d="M60 118 Q80 112 100 118 M180 114 Q200 108 220 114" stroke="#8fc0e0" stroke-width="3" fill="none"/>';
      return A(s,"A dark stone tunnel half full of water");
    },
    ys_cover:function(){
      var s='<rect width="320" height="190" fill="#1f2a44"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="#3a3428"/>';
      s+='<ellipse cx="170" cy="56" rx="80" ry="20" fill="#e8e0ff" opacity=".35"/>';
      [[120,66],[150,72],[180,70],[210,64],[140,58],[196,56]].forEach(function(p){s+='<path d="M'+p[0]+' '+(p[1]-10)+' L'+p[0]+' '+p[1]+'" stroke="#d8d0a0" stroke-width="1.5"/><circle cx="'+p[0]+'" cy="'+(p[1]+3)+'" r="4" fill="#ffe9a0"/>'});
      s+='<path d="M60 150 L60 118 M60 118 L80 118" stroke="#8b5a30" stroke-width="5"/>';
      return A(s,"A night sky with a glowing cloud full of lights like hanging lamps");
    },
    nm_sheep:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>';
      [[90,150],[150,156],[210,148]].forEach(function(p){s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="24" ry="15" fill="#f2f2f2"/><circle cx="'+(p[0]+24)+'" cy="'+(p[1]-8)+'" r="8" fill="#3a3428"/><path d="M'+(p[0]-12)+' '+(p[1]+12)+' L'+(p[0]-12)+' '+(p[1]+22)+' M'+(p[0]+10)+' '+(p[1]+12)+' L'+(p[0]+10)+' '+(p[1]+22)+'" stroke="#3a3428" stroke-width="3"/>'});
      return A(s,"A few sheep on dry, dusty ground");
    },
    nm_soil:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<path d="M110 150 L120 110 L200 110 L210 150Z" fill="#b8862a"/><path d="M114 112 Q160 70 206 112Z" fill="#8b6a40"/>'+camel(260,170,.5);
      return A(s,"A basket heaped with earth, beside a camel");
    },
    nm_caltrops:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(70,40,.9)+'<rect y="120" width="320" height="70" fill="'+AC.sand+'"/><path d="M120 190 L150 120 L170 120 L200 190Z" fill="'+AC.sand2+'"/>';
      [[140,150],[170,160],[160,176],[185,140],[130,172]].forEach(function(p){s+='<path d="M'+(p[0]-6)+' '+p[1]+' L'+(p[0]+6)+' '+p[1]+' M'+p[0]+' '+(p[1]-6)+' L'+p[0]+' '+(p[1]+6)+'" stroke="#55555c" stroke-width="3"/>'});
      return A(s,"Small iron spikes scattered on a road");
    },
    nm_fires:function(){
      var s='<rect width="320" height="190" fill="#1f2a44"/>'+stars(STARS)+'<path d="M0 140 L80 110 L160 130 L240 104 L320 130 L320 190 L0 190Z" fill="#3a3428"/>';
      [[60,150],[130,160],[200,150],[270,162]].forEach(function(p){s+='<path d="M'+(p[0]-8)+' '+p[1]+' Q'+p[0]+' '+(p[1]-22)+' '+(p[0]+8)+' '+p[1]+'Z" fill="'+AC.orange+'"/><path d="M'+(p[0]-4)+' '+p[1]+' Q'+p[0]+' '+(p[1]-12)+' '+(p[0]+4)+' '+p[1]+'Z" fill="'+AC.gold+'"/>'});
      return A(s,"Campfires burning on the hills at night");
    },
    ur_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      s+='<path d="M70 146 Q64 104 90 96 L120 96 Q140 104 134 146Z" fill="#a07850"/><path d="M90 96 L120 96" stroke="#6b4422" stroke-width="4"/>';
      s+='<path d="M150 146 Q150 124 180 122 Q210 124 210 146Z" fill="#8b5a30"/><ellipse cx="180" cy="124" rx="30" ry="6" fill="#6b4422"/>';
      s+='<path d="M230 146 Q222 110 246 104 Q270 110 262 146Z" fill="#c9a46a"/><rect x="242" y="96" width="8" height="10" fill="#6b4422"/><path d="M290 146 L290 40" stroke="#6b4422" stroke-width="4"/><path d="M286 44 L290 26 L294 44Z" fill="#c9ced6"/>';
      return A(s,"A food bag, a wooden bowl, a water skin and a spear");
    },
    af_mule:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><path d="M0 60 L90 130 L0 190Z M320 60 L230 130 L320 190Z" fill="#8b7a62"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<g transform="translate(160 152)"><rect x="-30" y="-30" width="8" height="30" fill="#c8c8c8"/><rect x="-16" y="-30" width="8" height="30" fill="#d8d8d8"/><rect x="16" y="-30" width="8" height="30" fill="#c8c8c8"/><rect x="28" y="-30" width="8" height="30" fill="#d8d8d8"/><ellipse cx="2" cy="-40" rx="40" ry="16" fill="#e6e6e6"/><path d="M32 -46 Q46 -72 62 -76 L70 -64 Q56 -60 46 -38Z" fill="#e6e6e6"/><path d="M60 -78 L56 -92 L64 -80Z" fill="#e6e6e6"/><rect x="-14" y="-58" width="30" height="10" rx="3" fill="#8a3a4a"/></g>';
      return A(s,"A grey mule with a red saddle cloth in a valley");
    },
    uq_sheep:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<path d="M0 140 L90 112 L180 132 L260 108 L320 130 L320 190 L0 190Z" fill="#c9b07a"/>';
      [[110,156],[160,162],[210,154],[250,166]].forEach(function(p){s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="18" ry="11" fill="#f2f2f2"/><circle cx="'+(p[0]+18)+'" cy="'+(p[1]-6)+'" r="6" fill="#3a3428"/>'});
      s+='<path d="M60 170 L66 110 Q72 100 80 108" stroke="#6b4422" stroke-width="5" fill="none"/>';
      return A(s,"A shepherd's crook and a small flock of sheep in the desert");
    },
    uq_nile:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<path d="M0 120 L60 90 L130 110 L130 190 L0 190Z" fill="#c9b07a"/><rect x="0" y="140" width="320" height="50" fill="#9bc47a"/><path d="M140 190 Q180 160 220 150 Q260 140 320 146 L320 166 Q260 160 230 170 Q200 180 186 190Z" fill="#5a8fb4"/>'+palm(170,146,.6)+palm(290,140,.6);
      return A(s,"The river Nile, with palm trees and a rocky hill beside it");
    },
    hb_chain:function(){
      var s='<rect width="320" height="190" fill="#3a3028"/><rect y="150" width="320" height="40" fill="#2a2420"/>';
      for(var i=0;i<8;i++){s+='<ellipse cx="'+(60+i*28)+'" cy="'+(110+(i%2)*6)+'" rx="16" ry="9" fill="none" stroke="#8a8f98" stroke-width="6"/>'}
      return A(s,"A heavy iron chain");
    },
    wh_spear:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<path d="M50 160 L270 40" stroke="#6b4422" stroke-width="6" stroke-linecap="round"/><path d="M262 36 L290 22 L278 50Z" fill="#c9ced6"/><path d="M110 128 L122 120" stroke="'+AC.gold+'" stroke-width="8"/>';
      return A(s,"A long throwing spear with a sharp iron point");
    },
    bs_pass:function(){
      var s='<rect width="320" height="190" fill="#1f2a44"/>'+stars(STARS)+'<path d="M0 190 L0 60 L120 120 L140 190Z M320 190 L320 50 L200 120 L180 190Z" fill="#4a4258"/><path d="M140 190 L150 126 L170 126 L180 190Z" fill="#3a3428"/>';
      s+='<circle cx="270" cy="34" r="12" fill="#fff6c8"/><circle cx="276" cy="30" r="10" fill="#1f2a44"/>';
      return A(s,"A narrow mountain pass under the night sky");
    },
    al_necklace:function(){
      var s='<rect width="320" height="190" fill="#3a2f4a"/><rect y="146" width="320" height="44" fill="#5a2a3a"/>';
      s+='<path d="M90 70 Q160 160 230 70" stroke="'+AC.gold+'" stroke-width="3" fill="none"/>';
      for(var i=0;i<=8;i++){var t=i/8,x=90+140*t,y=70+4*90*t*(1-t);s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(i===4?9:6)+'" fill="'+(i%2?'#2a2a30':'#e8e0d0')+'"/>'}
      return A(s,"A necklace of black and white beads");
    },
    kd_grapes:function(){
      var s='<rect width="320" height="190" fill="#4a4456"/><rect y="150" width="320" height="40" fill="#6b5a4a"/><rect x="236" y="26" width="46" height="46" fill="#cfe8ee"/><path d="M251 26 V72 M267 26 V72" stroke="#2b2620" stroke-width="4"/>';
      s+='<ellipse cx="150" cy="158" rx="70" ry="10" fill="#c9a36a"/><path d="M150 52 Q154 36 168 30" stroke="#6b4a22" stroke-width="5" fill="none"/><path d="M150 54 Q112 30 98 60 Q122 74 150 54Z" fill="'+AC.green+'"/>';
      [[120,72],[140,70],[160,70],[180,72],[130,88],[150,87],[170,88],[138,104],[160,104],[146,120],[162,119],[153,136]].forEach(function(d){s+='<circle cx="'+d[0]+'" cy="'+d[1]+'" r="11" fill="#7a3f8f"/><circle cx="'+(d[0]-3)+'" cy="'+(d[1]-4)+'" r="3" fill="#b98acb"/>'});
      return A(s,"A bunch of purple grapes in a dark room with one small barred window");
    },
    am_bees:function(){
      var s='<rect width="320" height="190" fill="#e6d6ae"/><path d="M0 150 L90 80 L170 140 L240 70 L320 130 L320 190 L0 190Z" fill="#a8865e"/><rect y="160" width="320" height="30" fill="'+AC.sand2+'"/>';
      var pts=[[120,60],[140,50],[160,64],[180,48],[200,60],[150,80],[176,76],[130,84],[196,82],[166,96],[110,72],[214,70]];
      for(var i=0;i<pts.length;i++){var x=pts[i][0],y=pts[i][1];s+='<ellipse cx="'+x+'" cy="'+y+'" rx="5" ry="3.4" fill="#e0a82a"/><path d="M'+(x-1)+' '+(y-3)+' L'+(x-1)+' '+(y+3)+' M'+(x+2)+' '+(y-3)+' L'+(x+2)+' '+(y+3)+'" stroke="#2a2010" stroke-width="1.3"/><ellipse cx="'+(x-1)+'" cy="'+(y-5)+'" rx="3" ry="2" fill="#ffffffaa"/>'}
      return A(s,"A swarm of bees and hornets over rocky hills");
    },
    ut_reeds:function(){
      var s='<rect width="320" height="190" fill="#d6e2d8"/>'+cloud(250,36,.8)+'<rect y="140" width="320" height="50" fill="#8aa07a"/><rect y="150" width="320" height="12" fill="#7aa0b4"/>';
      for(var i=0;i<34;i++){var x=6+i*9.4,h=60+((i*37)%40);s+='<path d="M'+x+' 150 Q'+(x+3)+' '+(150-h/2)+' '+(x+(i%2?6:-4))+' '+(150-h)+'" stroke="#6a8a4a" stroke-width="2.5" fill="none"/><ellipse cx="'+(x+(i%2?6:-4))+'" cy="'+(150-h)+'" rx="2.2" ry="7" fill="#8a6a3a"/>'}
      s+='<path d="M120 176 L130 158 L170 158 L180 176Z" fill="#b8925e"/><path d="M196 178 L204 160 L238 160 L246 178Z" fill="#b8925e"/><ellipse cx="150" cy="158" rx="22" ry="5" fill="#f2ead8"/><ellipse cx="221" cy="160" rx="19" ry="5" fill="#6b3a20"/>';
      return A(s,"Tall reeds by a river, with two baskets: one of rice, one of dates");
    },
    ut_banners:function(){
      var s='<rect width="320" height="190" fill="#e8dcc0"/><rect x="230" y="60" width="70" height="80" fill="#a8865e"/><path d="M230 60 L230 48 L242 48 L242 60 M258 60 L258 48 L270 48 L270 60 M286 60 L286 48 L298 48 L298 60" fill="#a8865e"/><rect y="140" width="320" height="50" fill="'+AC.sand2+'"/><rect y="132" width="320" height="10" fill="#7aa0b4"/>';
      s+='<ellipse cx="80" cy="128" rx="90" ry="36" fill="#d8c8a4" opacity=".85"/><ellipse cx="40" cy="110" rx="60" ry="30" fill="#e0d2b2" opacity=".8"/>';
      var cols=['#b0413e','#3d6e8c','#d9a441','#4a7a4a'];
      for(var i=0;i<4;i++){var x=40+i*34;s+='<path d="M'+x+' 160 L'+x+' 84" stroke="#5a3a20" stroke-width="3"/><path d="M'+x+' 86 L'+(x+24)+' 92 L'+x+' 100Z" fill="'+cols[i]+'"/>'}
      return A(s,"Banners on spears and clouds of dust, near a walled city by a river");
    },
    ut_tent:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,40)+'<rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>';
      s+='<rect x="20" y="100" width="60" height="44" fill="#d9c9a4"/><rect x="88" y="92" width="70" height="52" fill="#cdbb94"/><rect x="104" y="72" width="34" height="22" fill="#cdbb94"/><path d="M104 72 Q121 50 138 72Z" fill="#b8a678"/><rect x="164" y="104" width="50" height="40" fill="#d9c9a4"/>';
      s+='<path d="M236 144 L272 96 L308 144Z" fill="#e8dfc8"/><path d="M272 96 L272 144" stroke="#a8865e" stroke-width="2"/><path d="M262 144 L272 118 L282 144Z" fill="#6b4a2e"/>';
      return A(s,"A new city with a mosque and houses, and a simple cloth tent beside it");
    },
    nu_trench:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="110" width="320" height="80" fill="'+AC.sand2+'"/>';
      s+='<path d="M0 132 L320 120 L320 138 L0 152Z" fill="#6b4a2e"/><path d="M0 130 L320 118" stroke="#a8865e" stroke-width="3"/>';
      for(var i=0;i<5;i++){var x=40+i*60;s+='<path d="M'+x+' 112 L'+(x+18)+' 86 L'+(x+36)+' 112Z" fill="'+(i%2?'#c9b58c':'#b8a070')+'"/>'}
      s+='<rect x="30" y="158" width="40" height="26" fill="#d9c9a4"/><rect x="80" y="152" width="50" height="32" fill="#cdbb94"/><rect x="250" y="156" width="44" height="28" fill="#d9c9a4"/>'+palm(200,184,.7);
      return A(s,"A long trench with tents on the far side and houses of the city on the near side");
    },
    nu_wind:function(){
      var s='<rect width="320" height="190" fill="#2a3048"/><rect y="140" width="320" height="50" fill="#5a4a3a"/>';
      for(var i=0;i<7;i++){var y=30+i*18;s+='<path d="M'+(10+i*12)+' '+y+' Q'+(120+i*8)+' '+(y-14)+' '+(230+i*10)+' '+y+' T320 '+(y-4)+'" stroke="#9aa6bc" stroke-width="2" fill="none" opacity=".7"/>'}
      s+='<path d="M60 150 L90 110 L130 140Z" fill="#8a7a5a" transform="rotate(-18 90 130)"/><path d="M200 156 L226 124 L260 152Z" fill="#8a7a5a" transform="rotate(24 226 140)"/>';
      s+='<ellipse cx="160" cy="160" rx="16" ry="8" fill="#3a3030"/><path d="M146 160 Q160 178 174 160" fill="#3a3030"/><path d="M110 166 L118 160 L126 166" stroke="#7a6a5a" stroke-width="3" fill="none"/>';
      return A(s,"A fierce wind at night, blowing tents over and tipping a cooking pot");
    },
    fy_palace:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(60,150)+'<rect y="160" width="320" height="30" fill="'+AC.sand2+'"/>';
      s+='<rect x="110" y="50" width="160" height="112" fill="#b8a07a"/>';
      for(var i=0;i<8;i++){s+='<rect x="'+(110+i*20)+'" y="38" width="12" height="14" fill="#b8a07a"/>'}
      s+='<rect x="150" y="18" width="40" height="34" fill="#a8906a"/><rect x="160" y="8" width="20" height="12" fill="#a8906a"/>';
      for(var j=0;j<3;j++){s+='<rect x="'+(126+j*48)+'" y="80" width="14" height="22" fill="#5a3a20"/>'}
      s+='<rect x="174" y="128" width="32" height="34" fill="#5a3a20"/>';
      return A(s,"A tall palace with towers at dawn");
    },
    fy_bracelets:function(){
      var s='<rect width="320" height="190" fill="#2a3048"/>';
      for(var i=0;i<20;i++){s+='<circle cx="'+((i*61)%320)+'" cy="'+((i*37)%120+10)+'" r="1.4" fill="#fff"/>'}
      s+='<ellipse cx="120" cy="110" rx="34" ry="14" fill="none" stroke="#e0b030" stroke-width="9"/><ellipse cx="200" cy="96" rx="34" ry="14" fill="none" stroke="#e0b030" stroke-width="9"/>';
      s+='<path d="M232 76 Q252 60 270 66 M226 70 Q244 50 262 52" stroke="#9aa6bc" stroke-width="2" fill="none"/>';
      return A(s,"Two gold bracelets floating up into the night sky");
    },
    sk_mountains:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(70,30,.8)+'<path d="M0 150 L50 70 L90 120 L140 40 L190 110 L230 60 L280 120 L320 80 L320 190 L0 190Z" fill="#8a7a6a"/><path d="M140 40 L126 62 L140 56 L152 62Z M230 60 L220 76 L232 72 L240 78Z" fill="#e8e8ec"/>';
      s+='<rect y="160" width="320" height="30" fill="#7a8a5a"/><ellipse cx="80" cy="172" rx="40" ry="6" fill="#5a7a7a"/>';
      s+='<path d="M180 150 Q190 140 200 150 T220 150" stroke="#6b4a2e" stroke-width="3" fill="none"/>';
      return A(s,"Steep rocky mountains with a swamp at their foot");
    },
    sk_box:function(){
      var s='<rect width="320" height="190" fill="#3a2f2a"/><rect y="150" width="320" height="40" fill="#5a4030"/>';
      s+='<rect x="110" y="96" width="100" height="60" fill="#8a5a30" stroke="#d9a441" stroke-width="3"/><path d="M106 96 L160 70 L214 96Z" fill="#a06a38" stroke="#d9a441" stroke-width="3"/>';
      s+='<circle cx="132" cy="122" r="7" fill="#c0392b"/><circle cx="160" cy="126" r="7" fill="#e0b030"/><circle cx="188" cy="122" r="7" fill="#3a9a5a"/>';
      return A(s,"A small wooden box with red, yellow and green jewels");
    },
    io_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>';
      for(var i=0;i<22;i++){s+='<circle cx="'+((i*53)%320)+'" cy="'+((i*29)%90+8)+'" r="1.3" fill="#fff"/>'}
      s+='<circle cx="262" cy="36" r="14" fill="'+AC.gold+'"/><circle cx="268" cy="32" r="12" fill="'+AC.night+'"/><rect y="140" width="320" height="50" fill="#2a2a3a"/>';
      s+='<rect x="110" y="120" width="100" height="10" rx="3" fill="#7a3a3a"/><path d="M120 120 L160 98 L200 120Z" fill="#e8dcc0"/><path d="M160 98 L160 120" stroke="#b8a678" stroke-width="2"/><circle cx="96" cy="112" r="6" fill="'+AC.gold+'" opacity=".9"/><circle cx="96" cy="112" r="14" fill="'+AC.gold+'" opacity=".25"/>';
      return A(s,"A lamp and an open Qur'an on a prayer mat under the night sky");
    },
    io_camel:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(250,60)+'<rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>';
      s+='<path d="M110 150 m-40 0 a40 14 0 1 0 80 0 a40 14 0 1 0 -80 0" fill="none" stroke="#a8865e" stroke-width="2" stroke-dasharray="5 5"/><path d="M110 150 m-26 0 a26 9 0 1 0 52 0 a26 9 0 1 0 -52 0" fill="none" stroke="#a8865e" stroke-width="2" stroke-dasharray="5 5"/>';
      s+='<rect x="200" y="148" width="60" height="10" rx="3" fill="#7a3a3a"/>';
      return A(s,"Two circles of camel tracks in the sand, and a prayer mat");
    },
    am2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>';
      s+='<path d="M90 140 L90 92 Q160 70 230 92 L230 140Z" fill="#cdbb94"/><rect x="138" y="104" width="44" height="36" fill="#7a3a3a"/><path d="M148 104 L160 88 L172 104Z" fill="#e8dcc0"/><path d="M160 88 L160 104" stroke="#b8a678"/>';
      for(var i=0;i<3;i++){s+='<path d="M'+(200+i*14)+' '+(70-i*6)+' q6 -8 0 -16 q-6 -8 0 -16" stroke="'+AC.gold+'" stroke-width="2.5" fill="none"/>'}
      return A(s,"An open Qur'an on a stand, with lines rising like sound");
    },
    am2_ship:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(70,34,.8)+sunAt(268,40)+'<rect y="120" width="320" height="70" fill="#5a8aa8"/>';
      for(var i=0;i<6;i++){s+='<path d="M'+(i*60)+' 140 q15 -6 30 0 t30 0" stroke="#d8eaf2" stroke-width="2" fill="none"/>'}
      s+='<path d="M110 120 L210 120 L196 140 L124 140Z" fill="#7a5530"/><path d="M160 120 L160 60" stroke="#5a3a20" stroke-width="4"/><path d="M162 62 L204 112 L162 112Z" fill="#f2ead8"/>';
      return A(s,"A sailing ship on the sea");
    },
    ae_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      s+='<rect x="96" y="70" width="128" height="76" fill="#e8dcc0" stroke="#a8865e" stroke-width="2"/><path d="M96 70 L160 40 L224 70Z" fill="#b8a678"/><path d="M146 146 L146 110 Q160 96 174 110 L174 146Z" fill="#7a5530"/>';
      s+=palm(60,148,.9)+palm(266,148,.8)+'<path d="M160 60 c-6 -8 -16 -2 -10 6 l10 10 l10 -10 c6 -8 -4 -14 -10 -6z" fill="#c07587"/>';
      return A(s,"A small house with palm trees and a heart above the door");
    },
    ae_milk:function(){
      var s='<rect width="320" height="190" fill="#f2e6d0"/><rect y="140" width="320" height="50" fill="#d8c4a0"/>';
      s+='<path d="M120 112 Q160 150 200 112Z" fill="#c9a26a" stroke="#8a6a3a" stroke-width="2"/><ellipse cx="160" cy="112" rx="40" ry="8" fill="#fdfaf2" stroke="#8a6a3a" stroke-width="2"/>';
      s+='<path d="M40 60 L280 60" stroke="#b0413e" stroke-width="5"/><path d="M40 70 L280 70" stroke="#e8dcc0" stroke-width="5"/><path d="M40 80 L280 80" stroke="#b0413e" stroke-width="5"/>';
      return A(s,"A bowl of milk under a red-striped cloth");
    },
    ae_dolls:function(){
      var s='<rect width="320" height="190" fill="#f2e6d0"/><rect y="140" width="320" height="50" fill="#d8c4a0"/>';
      s+='<path d="M120 140 L150 140 L150 112 L170 108 L176 96 L168 92 L160 100 L130 104 L118 112Z" fill="#a8865e"/><path d="M140 112 L144 80 L156 112Z" fill="#e8dcc0"/><path d="M144 82 L158 78 L144 92Z" fill="#c07587"/><path d="M124 140 L124 150 M146 140 L146 150" stroke="#5a3a20" stroke-width="4"/>';
      s+='<path d="M210 140 L240 140 L240 116 L258 110 L262 100 L254 98 L248 106 L220 110 L208 118Z" fill="#8a6a4a"/><path d="M214 140 L214 150 M236 140 L236 150" stroke="#5a3a20" stroke-width="4"/>';
      return A(s,"Toy horses, one with little wings");
    },
    ae_lamp:function(){
      var s='<rect width="320" height="190" fill="#2a2430"/><rect y="150" width="320" height="40" fill="#4a3a30"/>';
      s+='<circle cx="160" cy="110" r="46" fill="'+AC.gold+'" opacity=".15"/><path d="M136 130 Q160 146 184 130 L178 120 L142 120Z" fill="#b8925e"/><path d="M160 120 q-8 -12 0 -24 q8 12 0 24z" fill="#f0c040"/>';
      return A(s,"A small oil lamp glowing in a dark room");
    },
    nn_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(64,46)+cloud(230,40,.8)+'<rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>'+palm(100,142,1)+palm(150,144,.8)+palm(230,142,.95);
      s+='<path d="M130 160 Q160 178 190 160" stroke="#8a6a3a" stroke-width="4" fill="none" stroke-linecap="round"/>';
      return A(s,"Palm trees of Madinah on a sunny day");
    },
    ba_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(250,64)+'<rect y="142" width="320" height="48" fill="'+AC.sand2+'"/>';
      s+='<path d="M120 142 L120 108 Q160 84 200 108 L200 142Z" fill="#e8dcc0" stroke="#a8865e" stroke-width="2"/><path d="M146 142 L146 120 Q160 110 174 120 L174 142Z" fill="#7a5530"/>';
      s+='<ellipse cx="80" cy="146" rx="22" ry="6" fill="#6b4a2e"/><path d="M64 146 Q80 116 96 146" fill="#b8925e"/><rect x="74" y="118" width="12" height="6" fill="#8a6a3a"/>';
      return A(s,"A water jar beside a simple doorway at sunset");
    },
    ba_star:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>';
      for(var i=0;i<26;i++){s+='<circle cx="'+((i*47)%320)+'" cy="'+((i*31)%110+6)+'" r="1.3" fill="#fff"/>'}
      s+='<circle cx="160" cy="60" r="10" fill="#fff6d0"/><circle cx="160" cy="60" r="26" fill="#fff6d0" opacity=".2"/><rect y="142" width="320" height="48" fill="#3a3448"/><rect x="138" y="112" width="44" height="34" fill="#1a1a1a"/><rect x="138" y="122" width="44" height="4" fill="'+AC.gold+'"/>';
      return A(s,"A bright star in the night sky over the Ka'bah");
    },
    fa_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      for(var i=0;i<7;i++){var x=40+i*40,h=40+(i%3)*14;s+='<path d="M'+x+' 146 Q'+(x+4)+' '+(146-h/2)+' '+x+' '+(146-h)+'" stroke="#6a8a4a" stroke-width="3" fill="none"/><circle cx="'+x+'" cy="'+(146-h)+'" r="9" fill="'+(i%2?'#f2ead8':'#f0c94a')+'"/><circle cx="'+x+'" cy="'+(146-h)+'" r="3.5" fill="#d9a441"/>'}
      s+=sunAt(270,40);
      return A(s,"A row of bright flowers in the sunshine");
    },
    fa_mill:function(){
      var s='<rect width="320" height="190" fill="#f2e6d0"/><rect y="140" width="320" height="50" fill="#d8c4a0"/>';
      s+='<ellipse cx="160" cy="138" rx="60" ry="16" fill="#8a8a8a"/><rect x="100" y="118" width="120" height="20" fill="#9a9a9a"/><ellipse cx="160" cy="118" rx="60" ry="16" fill="#b0b0b0"/><circle cx="160" cy="118" r="7" fill="#6a6a6a"/><path d="M200 112 L210 86" stroke="#6b4a2e" stroke-width="6" stroke-linecap="round"/>';
      s+='<path d="M60 152 Q70 140 80 152Z" fill="#e8d8a8"/><path d="M240 152 Q252 138 264 152Z" fill="#e8d8a8"/>';
      return A(s,"A stone hand mill for grinding grain");
    },
    jb_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(240,70)+'<rect y="144" width="320" height="46" fill="'+AC.sand2+'"/>';
      s+=palm(60,146,1.1)+palm(110,146,.9)+'<path d="M180 146 L180 120 L230 120 L230 146Z" fill="#d9c9a4"/><path d="M196 146 L196 130 L214 130 L214 146Z" fill="#7a5530"/><circle cx="270" cy="128" r="4" fill="#6a8a4a"/><path d="M270 146 L270 132" stroke="#6a8a4a" stroke-width="2"/><path d="M270 138 q-6 -4 -8 2 M270 140 q6 -4 8 2" stroke="#6a8a4a" stroke-width="2" fill="none"/>';
      return A(s,"A small house with an open door, palm trees and a little plant growing");
    },
    mm_cover:function(){
      var s='<rect width="320" height="190" fill="#e8dcc0"/><rect x="60" y="40" width="200" height="110" fill="#d9c9a4" stroke="#a8865e" stroke-width="2"/><rect y="150" width="320" height="40" fill="#b8a07a"/>';
      s+='<path d="M100 70 L220 70" stroke="#5a3a20" stroke-width="3"/><path d="M110 70 L110 64 M210 70 L210 64" stroke="#5a3a20" stroke-width="3"/>';
      s+='<rect x="118" y="88" width="94" height="10" rx="4" fill="#a8865e" stroke="#6b4a2e" stroke-width="2"/><path d="M212 88 L238 93 L212 98Z" fill="#c9a26a" stroke="#6b4a2e" stroke-width="2"/><rect x="106" y="83" width="12" height="20" rx="3" fill="#6b4a2e"/><rect x="96" y="89" width="12" height="8" rx="3" fill="#8a6a3a"/>';
      return A(s,"A wooden sword hanging on a wall");
    },
    ms2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      s+='<path d="M50 146 L50 100 L140 100 L140 146Z" fill="#e8dcc0" stroke="#a8865e" stroke-width="2"/><path d="M84 146 L84 118 Q95 108 106 118 L106 146Z" fill="#7a5530"/>';
      s+='<path d="M200 146 Q206 120 214 146Z" fill="#c9a26a"/><path d="M226 146 Q232 120 240 146Z" fill="#c9a26a"/><path d="M196 146 L246 146" stroke="#8a6a3a" stroke-width="3"/><path d="M260 92 L300 92 L294 110 L266 110Z" fill="#8a8aa0"/><path d="M266 110 L294 110 L280 128Z" fill="#7a5530"/>';
      return A(s,"A doorway, a pair of fine shoes left behind, and a rough cloak");
    },
    ms2_banner:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/><path d="M0 140 L70 70 L130 110 L190 50 L260 100 L320 70 L320 190 L0 190Z" fill="#b0806a"/><rect y="156" width="320" height="34" fill="'+AC.sand2+'"/>';
      s+='<path d="M160 160 L160 60" stroke="#5a3a20" stroke-width="5"/><path d="M162 62 L216 76 L162 92Z" fill="#2f2f2f"/>';
      return A(s,"A banner planted at the foot of Mount Uhud");
    },
    us2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(262,44)+'<rect y="146" width="320" height="44" fill="#9ab070"/>'+palm(60,148,1)+palm(110,150,.8);
      s+='<path d="M170 150 L170 110 Q200 92 230 110 L230 150Z" fill="#e8dcc0" stroke="#a8865e" stroke-width="2"/><path d="M190 150 L190 126 Q200 118 210 126 L210 150Z" fill="#7a5530"/><rect x="240" y="138" width="40" height="8" rx="3" fill="#7a3a3a"/><path d="M250 138 q10 -14 20 0" fill="#c07587"/>';
      return A(s,"A house among palm trees, with a prayer mat laid out");
    },
    sm_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      s+='<rect x="70" y="120" width="70" height="26" rx="4" fill="#7a3a3a"/><rect x="180" y="120" width="70" height="26" rx="4" fill="#3d6e8c"/>';
      s+='<path d="M136 96 L160 80 L184 96 L184 112 L136 112Z" fill="#e8dcc0" stroke="#a8865e" stroke-width="2"/><path d="M160 80 L160 112" stroke="#a8865e" stroke-width="2"/>'+sunAt(270,40);
      return A(s,"Two prayer mats side by side, with an open Qur'an");
    },
    sh_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(64,42)+'<rect y="140" width="320" height="50" fill="'+AC.sand2+'"/>';
      s+='<path d="M200 140 Q230 90 260 140Z" fill="#6a8a4a"/><rect x="226" y="120" width="8" height="22" fill="#6b4a2e"/>';
      for(var i=0;i<4;i++){var x=50+i*36;s+='<path d="M'+x+' 140 L'+(x+14)+' 116 L'+(x+28)+' 140Z" fill="#e8dfc8"/>'}
      return A(s,"Tents of pilgrims near a large tree");
    },
    ub2_cover:function(){
      var s='<rect width="320" height="190" fill="#f2e6d0"/><rect y="146" width="320" height="44" fill="#d8c4a0"/>';
      s+='<path d="M110 146 L110 96 L210 96 L210 146Z" fill="#7a5530"/><path d="M118 100 L160 92 L202 100 L202 140 L160 134 L118 140Z" fill="#fdfaf2" stroke="#a8865e" stroke-width="2"/><path d="M160 92 L160 134" stroke="#a8865e" stroke-width="2"/>';
      for(var i=0;i<5;i++){s+='<path d="M126 '+(106+i*6)+' L152 '+(104+i*6)+' M168 '+(104+i*6)+' L194 '+(106+i*6)+'" stroke="#6b6b6b" stroke-width="1.5"/>'}
      s+='<path d="M230 140 L262 100" stroke="#5a3a20" stroke-width="3"/><path d="M262 100 l4 -6 l-2 8z" fill="#2a2a2a"/><ellipse cx="236" cy="142" rx="10" ry="4" fill="#2a2a2a"/>';
      return A(s,"An open book of the Qur'an on a stand, with a reed pen and ink");
    },
    kj_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<path d="M0 150 L70 70 L120 110 L170 52 L240 120 L320 90 L320 190 L0 190Z" fill="#3b3550"/><path d="M160 64 q10 -8 20 0 l-4 10 h-12Z" fill="#1d1a2a"/>';
      s+='<rect y="160" width="320" height="30" fill="'+AC.sand2+'"/><rect x="214" y="132" width="60" height="30" fill="'+AC.cream+'"/><rect x="236" y="142" width="14" height="20" fill="'+AC.gold+'"/><rect x="220" y="140" width="10" height="8" fill="'+AC.gold+'" opacity=".8"/>';
      return A(s,"The mountain of the cave of Hira at night, and a lit house in Makkah below");
    },
    sw_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+cloud(220,36,.8)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<rect x="120" y="96" width="90" height="56" fill="'+AC.cream+'" stroke="'+AC.brown+'" stroke-width="2"/><rect x="156" y="118" width="18" height="34" fill="#8b5a30"/><rect x="132" y="108" width="14" height="12" fill="'+AC.gold+'" opacity=".7"/>'+palm(70,152,.9)+palm(258,152,.8);
      return A(s,"A simple house in the sun with palm trees beside it");
    },
    hf2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/><rect x="60" y="70" width="200" height="84" rx="6" fill="#d9b98a"/><rect x="68" y="78" width="184" height="68" rx="4" fill="#f4e8cf"/>';
      s+='<path d="M90 92 h140 M90 104 h140 M90 116 h120 M90 128 h100" stroke="#8b5a30" stroke-width="3" stroke-linecap="round" opacity=".6"/><rect x="146" y="58" width="28" height="16" rx="3" fill="'+AC.gold+'"/>';
      return A(s,"A wooden box holding written pages");
    },
    zk2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(250,60)+'<rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      s+='<ellipse cx="160" cy="140" rx="44" ry="12" fill="#7a4e29"/><path d="M118 132 q42 34 84 0Z" fill="#8b5a30"/><path d="M140 116 q4 -10 0 -18 M160 112 q4 -10 0 -18 M180 116 q4 -10 0 -18" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7" stroke-linecap="round"/>'+palm(40,148,.8)+palm(290,148,.9);
      return A(s,"A big pot of warm food at sunset");
    },
    zj_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<path d="M70 150 q20 -60 90 -66 q70 6 90 66Z" fill="#c07587" opacity=".35"/><rect x="120" y="96" width="80" height="50" rx="4" fill="#e7d3a8" stroke="#8b5a30" stroke-width="2"/><path d="M128 108 h64 M128 118 h64 M128 128 h48" stroke="#8b5a30" stroke-width="2.4" stroke-linecap="round"/><path d="M206 140 l18 -30 l6 4 l-18 30Z" fill="#8b5a30"/><circle cx="96" cy="138" r="10" fill="'+AC.gold+'"/><circle cx="226" cy="140" r="8" fill="'+AC.gold+'"/>';
      return A(s,"Leather work being sewn by hand, and coins to give away");
    },
    jw_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(270,36)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<path d="M40 148 L80 104 L120 148Z" fill="#c8793a"/><path d="M110 148 L150 110 L190 148Z" fill="#b8682e"/><path d="M180 148 L220 104 L260 148Z" fill="#c8793a"/><circle cx="150" cy="70" r="5" fill="#fff"/><circle cx="170" cy="60" r="4" fill="#fff"/><circle cx="190" cy="74" r="5" fill="#fff"/><circle cx="210" cy="62" r="4" fill="#fff"/>';
      return A(s,"Tents of a tribe in the desert, with white birds flying free above them");
    },
    sf2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(70,60)+'<rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<path d="M180 150 L180 96 L196 96 L196 86 L212 86 L212 96 L228 96 L228 86 L244 86 L244 96 L260 96 L260 150Z" fill="#8a6a48"/><rect x="212" y="122" width="16" height="28" fill="#4a3424"/>'+palm(120,152,1)+palm(290,152,.8)+camel(70,150,.7);
      return A(s,"The fort of Khaybar at sunset, with palm trees and a camel");
    },
    my_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(240,58)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<path d="M60 148 L100 100 L140 148Z" fill="'+AC.cream+'" stroke="#8b5a30" stroke-width="2"/><path d="M100 100 L100 148" stroke="#8b5a30" stroke-width="2"/>'+camel(200,148,.8)+palm(280,150,.8)+'<path d="M0 166 Q160 150 320 168" stroke="#c8a774" stroke-width="3" fill="none"/>';
      return A(s,"A camp on the road at Sarif, with a tent, a camel and a palm tree at sunset");
    },
    sm2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(250,44)+'<rect y="146" width="320" height="44" fill="'+AC.sand+'"/>';
      s+='<path d="M0 146 Q80 120 160 140 T320 132 L320 146Z" fill="'+AC.sand2+'"/><path d="M150 146 v-34 M142 120 l8 -8 8 8" stroke="#2f8f57" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M150 124 q-12 -6 -16 -18 q14 2 16 18 q2 -16 16 -18 q-4 12 -16 18Z" fill="#2f8f57"/><circle cx="150" cy="100" r="6" fill="'+AC.gold+'"/>';
      return A(s,"A small green plant standing firm in hot desert sand");
    },
    fs_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(70,64)+'<rect y="146" width="320" height="44" fill="'+AC.sand2+'"/>';
      s+='<rect x="130" y="92" width="110" height="56" fill="'+AC.cream+'" stroke="'+AC.brown+'" stroke-width="2"/><rect x="176" y="114" width="20" height="34" fill="#8b5a30"/><path d="M146 104 h18 v12 h-18Z" fill="'+AC.gold+'" opacity=".8"/><ellipse cx="100" cy="146" rx="26" ry="7" fill="#7a4e29"/><path d="M80 140 q20 14 40 0Z" fill="#8b5a30"/>'+palm(280,150,.8);
      return A(s,"A warm family house in Makkah with a cooking pot outside");
    },
    ur2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<circle cx="250" cy="44" r="14" fill="'+AC.gold+'"/><circle cx="256" cy="40" r="12" fill="'+AC.night+'"/><rect y="150" width="320" height="40" fill="#3b3550"/>';
      s+='<rect x="100" y="90" width="120" height="62" fill="#4a3f60"/><rect x="146" y="104" width="28" height="22" fill="'+AC.gold+'"/><circle cx="156" cy="116" r="4" fill="#8b5a30"/><circle cx="166" cy="117" r="3" fill="#8b5a30"/>';
      return A(s,"A lit window at night, with two figures close together inside");
    },
    uh2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+cloud(230,40,.8)+'<rect y="120" width="320" height="70" fill="#4a90c8"/><path d="M0 132 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>';
      s+='<path d="M110 122 h100 l-14 18 h-72Z" fill="#8b5a30"/><path d="M160 122 V64 L204 116Z" fill="#f7f2e9"/><path d="M156 122 V72 L124 116Z" fill="#e7d3a8"/><path d="M262 120 q16 -22 40 -10 q10 6 18 10Z" fill="#c8a774"/>';
      return A(s,"A sailing ship on the blue sea, with an island ahead");
    },
    ua_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(250,64)+'<path d="M0 150 L80 96 L150 150Z" fill="#9a5a3a"/><rect y="148" width="320" height="42" fill="'+AC.sand2+'"/>';
      s+='<ellipse cx="170" cy="112" rx="26" ry="32" fill="#8b5a30" stroke="'+AC.gold+'" stroke-width="4"/><circle cx="170" cy="112" r="7" fill="'+AC.gold+'"/><path d="M228 150 v-40 M220 118 h16" stroke="#6a5a4a" stroke-width="4" stroke-linecap="round"/><ellipse cx="228" cy="108" rx="7" ry="10" fill="#c8a774"/>';
      return A(s,"A shield and a water skin at the foot of the mountain of Uhud");
    },
    rb2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<circle cx="110" cy="112" r="30" fill="#e7d3a8" stroke="#8b5a30" stroke-width="5"/><circle cx="110" cy="112" r="22" fill="#f4e8cf"/><path d="M196 150 v-46 q0 -10 10 -12 h18 q10 2 10 12 v46Z" fill="#c8a774"/><path d="M206 92 v-10 h18 v10" stroke="#8b5a30" stroke-width="3" fill="none"/><circle cx="270" cy="128" r="10" fill="#c07587"/><circle cx="286" cy="138" r="8" fill="#8a6f9e"/>';
      return A(s,"A small daff drum, a water jar and two wool toys");
    },
    fr_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(260,40)+'<rect y="148" width="320" height="42" fill="'+AC.sand+'"/>';
      s+='<path d="M150 150 v-50" stroke="#7a5530" stroke-width="10"/><ellipse cx="150" cy="82" rx="58" ry="34" fill="#4f8a4a"/><ellipse cx="120" cy="92" rx="30" ry="20" fill="#5f9a56"/><ellipse cx="182" cy="90" rx="30" ry="20" fill="#5f9a56"/><rect x="230" y="112" width="60" height="38" fill="'+AC.cream+'" stroke="'+AC.brown+'" stroke-width="2"/><rect x="252" y="126" width="14" height="24" fill="#8b5a30"/>';
      return A(s,"A large shady tree and a small house nearby");
    },
    uhs_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<rect x="40" y="100" width="90" height="50" fill="'+AC.cream+'" stroke="'+AC.brown+'" stroke-width="2"/><rect x="190" y="100" width="90" height="50" fill="'+AC.cream+'" stroke="'+AC.brown+'" stroke-width="2"/><path d="M140 150 v-24 a20 20 0 0 1 40 0 v24Z" fill="#b8682e"/><path d="M152 150 v-14 a8 8 0 0 1 16 0 v14Z" fill="#3a2414"/><path d="M160 104 q-6 -8 0 -14 q6 -6 0 -12" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>';
      return A(s,"Two neighbouring houses sharing a clay bread oven between them");
    },
    ay2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<path d="M60 150 L120 80 L180 150Z" fill="#c07587" opacity=".5"/><path d="M120 80 V150" stroke="#8b5a30" stroke-width="4"/><ellipse cx="236" cy="140" rx="30" ry="9" fill="#e7d3a8" stroke="#8b5a30" stroke-width="2"/><ellipse cx="236" cy="138" rx="22" ry="5" fill="#fff"/>';
      return A(s,"A tent with its pole, and a bowl of milk");
    },
    kb_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="#3b3550"/>';
      s+='<path d="M90 150 L160 92 L230 150Z" fill="#f7f2e9" opacity=".9"/><path d="M160 92 V150" stroke="#8b5a30" stroke-width="3"/><path d="M150 150 v-24 h20 v24Z" fill="'+AC.gold+'" opacity=".8"/>'+palm(50,152,.8)+palm(280,152,.8);
      return A(s,"A tent lit from inside, in Madinah at night");
    },
    um2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<path d="M60 40 h200" stroke="#8b5a30" stroke-width="4"/><path d="M100 40 v20 M160 40 v24 M220 40 v20" stroke="#8b5a30" stroke-width="2"/><ellipse cx="100" cy="72" rx="12" ry="16" fill="#8b4a2a"/><ellipse cx="160" cy="78" rx="14" ry="18" fill="#8b4a2a"/><ellipse cx="220" cy="72" rx="12" ry="16" fill="#8b4a2a"/>';
      s+='<ellipse cx="160" cy="140" rx="46" ry="12" fill="#7a4e29"/><path d="M116 132 q44 30 88 0Z" fill="#8b5a30"/><path d="M134 128 q10 -12 22 -2 q12 -12 24 0" stroke="#4f8a4a" stroke-width="5" fill="none" stroke-linecap="round"/>';
      return A(s,"Bunches of dates hanging up, and a pot of barley with green leaves");
    },
    uw2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(70,58)+'<rect y="148" width="320" height="42" fill="'+AC.sand2+'"/>';
      s+='<rect x="140" y="80" width="120" height="70" fill="'+AC.cream+'" stroke="'+AC.brown+'" stroke-width="2"/><rect x="186" y="110" width="26" height="40" fill="#8b5a30"/><path d="M150 96 h30 v10 h-30Z" fill="'+AC.gold+'" opacity=".8"/><rect x="226" y="56" width="16" height="28" fill="'+AC.cream+'" stroke="'+AC.brown+'" stroke-width="2"/><path d="M222 56 L234 42 L246 56Z" fill="'+AC.green+'"/>';
      return A(s,"A house in Madinah with its own small minaret for the call to prayer");
    },
    ab_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(250,42)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+kaaba(150,152,1)+palm(50,152,.9)+palm(280,152,.8);
      return A(s,"The Ka'bah in Makkah under a bright sun, with palm trees");
    },
    ab_chain:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(260,40)+'<rect y="120" width="320" height="70" fill="'+AC.sand+'"/>';
      s+='<path d="M40 120 v-50 h10 v50 M110 120 v-50 h10 v50" fill="none" stroke="#8b5a30" stroke-width="5"/><path d="M50 74 l40 6 v36 l-40 -6Z" fill="none" stroke="#8b5a30" stroke-width="4"/>';
      for(var i=0;i<6;i++){s+='<ellipse cx="'+(150+i*22)+'" cy="'+(150+(i%2)*4)+'" rx="12" ry="7" fill="none" stroke="#6a6a72" stroke-width="4"/>'}
      s+='<path d="M282 150 l12 -10 M286 156 l14 4" stroke="#6a6a72" stroke-width="4" stroke-linecap="round"/>';
      return A(s,"A broken chain lying on warm sand, beside a small open gate, under a bright sun");
    },
    ab_cave:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<path d="M0 150 L90 50 L170 110 L230 60 L320 150Z" fill="#3b3550"/><path d="M130 150 q0 -50 40 -52 q40 2 40 52Z" fill="#14121c"/><rect y="148" width="320" height="42" fill="#5a4e3a"/>';
      for(var i=0;i<5;i++){s+='<ellipse cx="'+(220+i*20)+'" cy="'+(166+(i%2)*8)+'" rx="4" ry="6" fill="#3a3226"/>'}
      return A(s,"A dark mountain cave under the stars, with small footprints leading away across the sand");
    },
    ab_sacks:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(250,152,.9);
      [[70,150],[100,150],[85,126],[130,150],[115,128]].forEach(function(p){s+='<path d="M'+(p[0]-16)+' '+p[1]+' q0 -30 16 -30 q16 0 16 30Z" fill="#c8a774" stroke="#8b5a30" stroke-width="2"/><path d="M'+(p[0]-5)+' '+(p[1]-28)+' h10" stroke="#8b5a30" stroke-width="3"/>'});
      s+=camel(180,152,.7);
      return A(s,"A big pile of sacks, with a camel waiting by a mosque");
    },
    ab_mosque:function(){
      var s='<rect width="320" height="190" fill="#9aa3ad"/>'+cloud(80,40,1)+cloud(230,50,.9)+'<rect y="150" width="320" height="40" fill="#b9ab8e"/>'+mosque(160,152,1.1)+palm(50,152,.9)+palm(280,152,.9)+'<circle cx="160" cy="132" r="5" fill="'+AC.gold+'"/>';
      return A(s,"A quiet mosque with palm trees under a grey sky, and one lamp lit");
    },
    ab_pages:function(){
      var s='<rect width="320" height="190" fill="'+AC.cream+'"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<path d="M40 150 l60 -70" stroke="#a37a3a" stroke-width="7" stroke-linecap="round"/><path d="M60 150 l70 -60" stroke="#b8894a" stroke-width="6" stroke-linecap="round"/><ellipse cx="150" cy="146" rx="22" ry="7" fill="#d8d2c4"/><ellipse cx="180" cy="148" rx="16" ry="5" fill="#cfc8b8"/>';
      s+='<rect x="210" y="104" width="70" height="44" rx="3" fill="#f4e8cf" stroke="#8b5a30" stroke-width="2"/><path d="M210 126 h70 M245 104 v44" stroke="#c07587" stroke-width="3"/>';
      return A(s,"Palm stalks and thin flat stones beside a neat bundle of pages");
    },
    ab_dusk:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(250,70)+'<rect y="150" width="320" height="40" fill="'+AC.sand2+'"/><rect x="90" y="96" width="140" height="56" fill="#c7a77a" stroke="#8b5a30" stroke-width="2"/><rect x="150" y="116" width="20" height="36" fill="#6a4426"/>'+palm(50,152,.9)+palm(270,152,.8);
      return A(s,"A mud-brick mosque and palm trees at dusk, with a small closed door");
    },
    um3_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<circle cx="250" cy="44" r="14" fill="'+AC.gold+'"/><circle cx="256" cy="40" r="12" fill="'+AC.night+'"/><rect y="150" width="320" height="40" fill="#3b3550"/>';
      s+='<rect x="60" y="100" width="70" height="52" fill="#4a3f60"/><rect x="150" y="90" width="80" height="62" fill="#4a3f60"/><rect x="170" y="112" width="16" height="16" fill="'+AC.gold+'"/><path d="M262 152 v-26" stroke="#8b5a30" stroke-width="3"/><path d="M256 126 h12 v-10 h-12Z" fill="'+AC.gold+'"/>';
      return A(s,"Madinah at night, with a lit window and a lantern by the road");
    },
    ut2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(60,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<ellipse cx="200" cy="140" rx="36" ry="10" fill="#8a7a62"/><rect x="164" y="112" width="72" height="30" fill="#a8977a"/><ellipse cx="200" cy="112" rx="36" ry="9" fill="#4a90c8"/><path d="M174 112 v-34 h52 v34" stroke="#7a5530" stroke-width="4" fill="none"/><path d="M200 78 v20" stroke="#6a6a72" stroke-width="2"/><rect x="194" y="96" width="12" height="10" fill="#8b5a30"/>'+palm(70,152,.9)+palm(285,152,.8);
      return A(s,"A water well with a bucket, between palm trees");
    },
    al2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/>'+sunAt(70,60)+'<rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>';
      s+='<path d="M180 152 V62" stroke="#6a4426" stroke-width="5"/><path d="M182 64 q40 6 60 -4 q-6 22 -2 40 q-22 10 -58 2Z" fill="#2f8f57"/>'+palm(70,152,.9)+palm(280,152,.8);
      return A(s,"A green banner raised high at sunset, between palm trees");
    },
    hs_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(260,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>';
      s+='<path d="M120 150 v-30 M200 150 v-30" stroke="#4f8a4a" stroke-width="4"/><circle cx="120" cy="112" r="14" fill="#e86a8a"/><circle cx="120" cy="112" r="5" fill="'+AC.gold+'"/><circle cx="200" cy="112" r="14" fill="#c07587"/><circle cx="200" cy="112" r="5" fill="'+AC.gold+'"/><path d="M120 136 q-12 -4 -14 -12 M200 136 q12 -4 14 -12" stroke="#4f8a4a" stroke-width="3" fill="none"/>';
      return A(s,"Two sweet-smelling flowers growing side by side in the sun");
    },
    mw_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(70,40)+'<rect y="132" width="320" height="58" fill="#4a90c8"/><path d="M0 132 h120 l20 -10 v10 h180" fill="none"/>';
      s+='<path d="M0 132 L0 100 L60 104 L110 132Z" fill="'+AC.sand2+'"/>'+mosque(50,110,.6)+'<path d="M170 134 h80 l-12 14 h-56Z" fill="#8b5a30"/><path d="M210 134 V84 L246 128Z" fill="#f7f2e9"/>';
      return A(s,"A city on the coast of Syria, with a ship sailing out to sea");
    },
    iz_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(260,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+kaaba(140,152,1.1)+'<path d="M200 152 v-40 h40 v40" fill="none" stroke="#8b5a30" stroke-width="3"/><path d="M196 112 h48 M196 128 h48" stroke="#8b5a30" stroke-width="2"/>'+palm(40,152,.8);
      return A(s,"The Ka'bah being rebuilt, with wooden scaffolding beside it");
    },
    sm_cover2:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(260,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(60,152,1)+palm(110,152,.8)+'<path d="M180 152 L230 100 L280 152Z" fill="#f7f2e9" stroke="#8b5a30" stroke-width="2"/>';
      return A(s,'A tent beside palm trees in Madinah');
    },
    am3_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(260,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(160,152,1)+'<rect x="60" y="128" width="22" height="12" fill="#b8682e"/><rect x="84" y="128" width="22" height="12" fill="#b8682e"/><rect x="72" y="116" width="22" height="12" fill="#c8793a"/>';
      return A(s,'Mud bricks beside a simple mosque');
    },
    hn_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(260,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M160 150 v-34" stroke="#4f8a4a" stroke-width="4"/><circle cx="160" cy="108" r="16" fill="#c07587"/><circle cx="160" cy="108" r="6" fill="'+AC.gold+'"/>';
      return A(s,'A single sweet-smelling flower in the sun');
    },
    jr_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(260,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M110 152 q20 -40 50 -36 q14 -24 30 -6 l-6 6 q-8 -6 -14 2 q20 6 20 34Z" fill="#8b5a30"/><path d="M130 152 v-14 M170 152 v-14" stroke="#6a4426" stroke-width="5"/>';
      return A(s,'A horse standing steady in the sun');
    },
    ab2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+sunAt(260,40)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+cloud(100,50,1)+cloud(200,40,.9)+'<path d="M90 70 l-6 14 M110 72 l-6 14 M190 62 l-6 14 M212 64 l-6 14" stroke="#4a90c8" stroke-width="3" stroke-linecap="round"/>'+palm(60,152,.9)+palm(270,152,.8);
      return A(s,'Rain clouds over dry land with palm trees');
    },
    uaz_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="#3b3550"/><rect x="100" y="96" width="120" height="56" fill="#4a3f60"/>';
      s+='<rect x="128" y="112" width="12" height="24" fill="#f4e8cf"/><path d="M134 112 q-5 -8 0 -14 q5 6 0 14Z" fill="'+AC.gold+'"/><circle cx="190" cy="128" r="3" fill="'+AC.gold+'" opacity=".6"/>';
      return A(s,"A room at night with a candle put out and a tiny lamp still glowing");
    },
    tb_sm:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><circle cx="250" cy="50" r="18" fill="#f4c15a"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>'+mosque(150,152,1.2)+palm(270,152,.8);
      return A(s,'A mosque in Madinah at sunrise');
    },
    tb_ur:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(90,40,1)+'<rect y="145" width="320" height="45" fill="'+AC.sand+'"/>'+palm(70,148,1)+palm(250,148,.9)+'<ellipse cx="160" cy="140" rx="38" ry="10" fill="#8a7a60"/><rect x="122" y="112" width="76" height="28" fill="#a89574"/><ellipse cx="160" cy="112" rx="38" ry="9" fill="#5aa7c9"/><path d="M140 112 L140 70 L180 70 L180 112" stroke="'+AC.brown+'" stroke-width="4" fill="none"/>';
      return A(s,'A well with sweet water among palm trees');
    },
    tb_hb:function(){
      var s='<rect width="320" height="190" fill="'+AC.dusk+'"/><rect y="120" width="320" height="30" fill="#6fa8c9"/><rect y="150" width="320" height="40" fill="'+AC.sand2+'"/>'+palm(40,150,.9)+palm(290,150,1)+'<path d="M100 120 l6 -26 M112 120 l4 -30 M124 120 l7 -24 M200 120 l5 -28 M214 120 l6 -24" stroke="#6b8f3a" stroke-width="3"/>';
      return A(s,'A river with reeds and palm trees in Basra');
    },
    tb_is:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(240,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/><rect x="60" y="96" width="80" height="56" fill="#c9a86a"/><path d="M52 96 h96 l-10 -18 h-76z" fill="'+AC.teal+'"/><rect x="180" y="96" width="80" height="56" fill="#c9a86a"/><path d="M172 96 h96 l-10 -18 h-76z" fill="'+AC.orange+'"/><rect x="70" y="110" width="18" height="30" fill="#8a5fa8"/><rect x="92" y="110" width="18" height="30" fill="#d9a521"/><rect x="114" y="110" width="18" height="30" fill="#2f8f57"/>';
      return A(s,'Cloth shops in a market');
    },
    tb_sj:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="#3b3550"/><path d="M120 150 l40 -30 l40 30z" fill="#8b5a30"/><path d="M118 118 q42 -18 42 0 q0 -18 42 0 l0 8 q-42 -14 -42 4 q0 -18 -42 -4z" fill="'+AC.cream+'"/><circle cx="250" cy="45" r="14" fill="'+AC.cream+'"/><circle cx="256" cy="41" r="12" fill="'+AC.night+'"/>';
      return A(s,"An open Qur'an on a stand under the night sky");
    },
    tb_za:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="#3b3550"/><rect x="60" y="92" width="70" height="58" fill="#4a3f60"/><rect x="86" y="118" width="18" height="32" fill="#2a2238"/><rect x="190" y="100" width="70" height="50" fill="#4a3f60"/><rect x="216" y="122" width="18" height="28" fill="#f4e8cf" opacity=".8"/><ellipse cx="160" cy="136" rx="16" ry="14" fill="#c9a86a"/><path d="M150 124 q10 -10 20 0" stroke="#8b5a30" stroke-width="3" fill="none"/>';
      return A(s,'Houses at night, with a sack of bread left at a door');
    },
    tb_mj:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/><path d="M110 150 l50 -40 l50 40z" fill="#8b5a30"/><path d="M108 112 q52 -22 52 0 q0 -22 52 0 l0 10 q-52 -18 -52 4 q0 -22 -52 -4z" fill="'+AC.cream+'"/>';
      return A(s,"An open Qur'an on a stand in the daylight");
    },
    tb_qt:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="#3b3550"/><path d="M110 150 l0 -40 l100 0 l0 40z" fill="#6b5a8a"/><path d="M120 110 l40 -50 l40 50z" fill="#8a5fa8"/><circle cx="160" cy="128" r="8" fill="'+AC.gold+'"/>';
      return A(s,'A carved stone tablet under the stars');
    },
    tb_sh:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(60,150,.9)+'<rect x="150" y="100" width="110" height="50" fill="#c9a86a"/><path d="M140 100 h130 l-14 -20 h-102z" fill="'+AC.teal+'"/><rect x="196" y="118" width="20" height="32" fill="#8b5a30"/>';
      return A(s,'A house in Kufa by the palm trees');
    },
    tb_shr:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/><rect x="90" y="90" width="140" height="60" fill="#c9a86a"/><path d="M80 90 h160 l-20 -24 h-120z" fill="'+AC.brown+'"/><path d="M160 100 v34 M140 108 h40 M140 108 l-8 16 h16z M180 108 l-8 16 h16z" stroke="'+AC.ink+'" stroke-width="3" fill="none"/>';
      return A(s,'A court house with a pair of scales');
    },
    tb_qs:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(50,150,.9)+palm(270,150,.9)+'<rect x="110" y="92" width="100" height="58" fill="'+AC.cream+'"/><rect x="150" y="116" width="20" height="34" fill="#8b5a30"/><rect x="122" y="104" width="16" height="14" fill="#8ac0d8"/><rect x="182" y="104" width="16" height="14" fill="#8ac0d8"/>';
      return A(s,'A simple house in Madinah');
    },
    tb_ik:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/><rect x="120" y="100" width="80" height="50" fill="#c9a86a"/><rect x="150" y="118" width="20" height="32" fill="#8b5a30"/><path d="M60 150 l20 -40 l20 40z M230 150 l20 -46 l20 46z" fill="#a89574"/>';
      return A(s,'A house at the edge of the desert');
    },
    tb_au:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(250,150,1)+'<path d="M80 150 q30 -40 60 0z" fill="#8a7a60"/><path d="M170 150 q20 -24 40 0z" fill="#a89574"/>';
      return A(s,'Rocks in the desert');
    },
    tb_aa:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/><rect x="100" y="104" width="120" height="46" fill="#c9a86a"/><path d="M120 140 l40 -26 l40 26z" fill="#8b5a30"/><path d="M118 116 q42 -14 42 0 q0 -14 42 0 l0 6 q-42 -10 -42 3 q0 -13 -42 -3z" fill="'+AC.cream+'"/>';
      return A(s,"A Qur'an on a stand in a classroom");
    },
    tb_tb:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="#3b3550"/><path d="M140 150 v-30 a20 20 0 0 1 40 0 v30z" fill="#4a3f60"/><path d="M160 112 l-4 -10 l4 -6 l4 6z" fill="'+AC.gold+'"/><rect x="110" y="146" width="100" height="6" fill="#8a5fa8"/>';
      return A(s,'A mihrab glowing at night');
    },
    tb_mt:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/><rect x="130" y="80" width="60" height="76" fill="'+AC.cream+'" stroke="'+AC.brown+'" stroke-width="2"/><path d="M140 96 h40 M140 108 h40 M140 120 h28" stroke="'+AC.ink+'" stroke-width="2"/><path d="M200 140 l30 -60" stroke="#8b5a30" stroke-width="4"/>';
      return A(s,'A note with a pen beside it');
    },
    tb_rk:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="#3b3550"/><rect x="110" y="100" width="100" height="50" fill="#4a3f60"/><rect x="150" y="118" width="20" height="32" fill="#f4e8cf" opacity=".85"/><circle cx="250" cy="45" r="14" fill="'+AC.cream+'"/><circle cx="256" cy="41" r="12" fill="'+AC.night+'"/>';
      return A(s,'A lit doorway at night');
    },
    tb_az:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(60,150,.9)+'<rect x="130" y="96" width="90" height="54" fill="#c9a86a"/><rect x="166" y="116" width="18" height="34" fill="#8b5a30"/><circle cx="250" cy="60" r="16" fill="#f4c15a"/>';
      return A(s,'A house in Basra in the sun');
    },
    tb_zh:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/><rect x="110" y="118" width="100" height="12" fill="#8a5fa8"/><rect x="116" y="106" width="90" height="12" fill="'+AC.teal+'"/><rect x="122" y="94" width="78" height="12" fill="'+AC.orange+'"/><rect x="110" y="130" width="100" height="20" fill="'+AC.brown+'"/>';
      return A(s,'A pile of books');
    },
    tb_am:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(250,150,.9)+'<path d="M110 150 l50 -40 l50 40z" fill="#8b5a30"/><path d="M108 112 q52 -22 52 0 q0 -22 52 0 l0 10 q-52 -18 -52 4 q0 -22 -52 -4z" fill="'+AC.cream+'"/>';
      return A(s,"An open Qur'an on a stand");
    },
    tb_mk:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(160,152,1)+palm(60,150,.8)+'<path d="M230 150 l20 -60 l20 60z" fill="#a89574"/>';
      return A(s,'A mosque in Damascus');
    },
    tb_rr:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(40,150,.9)+'<rect x="100" y="96" width="120" height="54" fill="'+AC.cream+'"/><path d="M92 96 h136 l-16 -20 h-104z" fill="'+AC.green+'"/><rect x="150" y="116" width="20" height="34" fill="#8b5a30"/>';
      return A(s,'A house of learning in Madinah');
    },
    tb_ay:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="#3b3550"/><rect x="120" y="100" width="80" height="50" fill="#4a3f60"/><rect x="150" y="116" width="20" height="34" fill="#f4e8cf" opacity=".8"/><path d="M100 150 q-10 -30 10 -50 M220 150 q10 -30 -10 -50" stroke="#6b5a8a" stroke-width="4" fill="none"/>';
      return A(s,'A quiet street at night');
    },
    tb_mn:function(){
      var s='<rect width="320" height="190" fill="'+AC.night+'"/>'+stars(STARS)+'<rect y="150" width="320" height="40" fill="#3b3550"/>'+mosque(160,152,1.1)+'<path d="M40 70 q20 -20 40 0 q20 -14 30 6 h-80z" fill="#9aa3ad"/><path d="M60 80 l-4 10 M74 80 l-4 10 M88 80 l-4 10" stroke="#8ac0d8" stroke-width="2"/>';
      return A(s,'A mosque at night with a rain cloud');
    },
    tb_ad:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/><rect x="135" y="92" width="50" height="58" fill="#2a2420"/><rect x="135" y="104" width="50" height="6" fill="'+AC.gold+'"/><path d="M60 150 l30 -50 l30 50z M200 150 l40 -60 l40 60z" fill="#a89574"/>';
      return A(s,"The Ka'bah among the hills of Makkah");
    },
    tb_st:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(160,152,1.2)+palm(50,150,.8)+palm(275,150,.8);
      return A(s,'The great mosque of Basra');
    },
    tb_ia:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/><path d="M140 150 v-40 h40 v40z" fill="#9aa3ad"/><path d="M136 110 q24 -40 48 0z" fill="#7c8590"/><rect x="146" y="116" width="28" height="6" fill="#2a2420"/>';
      return A(s,"A soldier's helmet");
    },
    tb_sf:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(60,150,.9)+palm(260,150,.9)+'<ellipse cx="160" cy="132" rx="22" ry="18" fill="#c9a86a"/><path d="M146 118 q14 -12 28 0" stroke="#8b5a30" stroke-width="3" fill="none"/><circle cx="160" cy="134" r="6" fill="'+AC.gold+'"/>';
      return A(s,'A bag of gold coins');
    },
    an_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(200,152,1.1)+palm(70,150,.9)+palm(110,150,.7)+'<rect x="40" y="118" width="42" height="32" fill="#c9a978"/><rect x="55" y="128" width="12" height="22" fill="#6b4a2a"/>';
      return A(s,'A house and a mosque in Madinah');
    },
    ja_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(60,150,1)+palm(120,150,.85)+palm(250,150,1)+'<ellipse cx="185" cy="150" rx="34" ry="14" fill="#7a4a22"/><ellipse cx="185" cy="142" rx="22" ry="10" fill="#8b5a30"/>';
      return A(s,'Date palms and a heap of dates in a garden in Madinah');
    },
    tb_ms:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(170,152,1.15)+palm(60,150,.8)+palm(285,150,.75)+'<path d="M0 165 Q160 150 320 168 L320 190 L0 190z" fill="#7fb3c8"/>';
      return A(s,'The great mosque of Kufa by the river');
    },
    tb_nk:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(170,152,1.15)+palm(60,150,.8)+palm(285,150,.75)+'<path d="M0 165 Q160 150 320 168 L320 190 L0 190z" fill="#7fb3c8"/>';
      return A(s,'The great mosque of Kufa by the river');
    },
    tb_amm:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+palm(70,150,.9)+palm(250,150,.9)+'<rect x="130" y="110" width="60" height="40" fill="#c9a978"/><rect x="153" y="124" width="14" height="26" fill="#6b4a2a"/>';
      return A(s,'A house among the palms of Yemen');
    },
    tb_aw:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(170,152,1.15)+palm(60,150,.8)+palm(285,150,.75)+'<path d="M0 165 Q160 150 320 168 L320 190 L0 190z" fill="#7fb3c8"/>';
      return A(s,'The great mosque of Kufa by the river');
    },
    tb_si:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(170,152,1.15)+palm(60,150,.8)+palm(285,150,.75)+'<path d="M0 165 Q160 150 320 168 L320 190 L0 190z" fill="#7fb3c8"/>';
      return A(s,'The great mosque of Kufa by the river');
    },
    tb_hu:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 160 Q160 146 320 162 L320 190 L0 190z" fill="#7fb3c8"/>'+mosque(160,150,1.1)+palm(60,150,.8)+palm(270,150,.8)+'';
      return A(s,'A mosque by the river in Baghdad');
    },
    tb_ab:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(170,152,1.15)+palm(60,150,.8)+palm(285,150,.75)+'<path d="M0 165 Q160 150 320 168 L320 190 L0 190z" fill="#7fb3c8"/>';
      return A(s,'The great mosque of Kufa by the river');
    },
    tb_ku:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.2)+palm(55,150,.9)+palm(95,150,.7)+palm(270,150,.85)+'';
      return A(s,"The Prophet's ﷺ mosque among the palms of Madinah");
    },
    tb_im:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M40 150 l40 -60 l40 60z M200 150 l45 -70 l45 70z" fill="#a89574"/><rect x="138" y="96" width="46" height="54" fill="#2a2420"/><rect x="138" y="108" width="46" height="6" fill="'+AC.gold+'"/>';
      return A(s,"The Ka'bah among the hills of Makkah");
    },
    tb_za2:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.2)+palm(55,150,.9)+palm(95,150,.7)+palm(270,150,.85)+'';
      return A(s,"The Prophet's ﷺ mosque among the palms of Madinah");
    },
    tb_ah:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.2)+palm(55,150,.9)+palm(95,150,.7)+palm(270,150,.85)+'';
      return A(s,"The Prophet's ﷺ mosque among the palms of Madinah");
    },
    uh3_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M40 150 l40 -60 l40 60z M200 150 l45 -70 l45 70z" fill="#a89574"/><rect x="138" y="96" width="46" height="54" fill="#2a2420"/><rect x="138" y="108" width="46" height="6" fill="'+AC.gold+'"/>';
      return A(s,"The Ka'bah among the hills of Makkah");
    },
    au2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 140 Q160 125 320 140 L320 190 L0 190z" fill="#5a9bb8"/><path d="M110 120 h100 l-15 22 h-70z" fill="#8b5a30"/><path d="M160 120 v-60 l35 50z" fill="'+AC.cream+'"/>';
      return A(s,'A ship sailing on the sea');
    },
    uf_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.2)+palm(55,150,.9)+palm(95,150,.7)+palm(270,150,.85)+'';
      return A(s,"The Prophet's ﷺ mosque among the palms of Madinah");
    },
    bl_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(160,152,1.3)+'<circle cx="160" cy="52" r="9" fill="'+AC.gold+'"/>'+palm(60,150,.8)+palm(270,150,.8);
      return A(s,'A mosque, where the adhan is called');
    },
    ad2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M110 160 L210 60" stroke="#9aa3ad" stroke-width="9" stroke-linecap="round"/><path d="M100 170 L130 140 M115 135 L135 155" stroke="#6b4a2a" stroke-width="8" stroke-linecap="round"/><path d="M200 140 q20 -10 40 0 q-20 10 -40 0z" fill="#c0392b"/>';
      return A(s,'A sword and a red headband');
    },
    kb2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.2)+palm(55,150,.9)+palm(95,150,.7)+palm(270,150,.85)+'';
      return A(s,"The Prophet's ﷺ mosque among the palms of Madinah");
    },
    hz_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 150 Q90 60 180 150z" fill="#b08a5a"/><path d="M120 150 Q220 80 320 150z" fill="#9a7a50"/>'+palm(60,150,.7);
      return A(s,'The mountain of Uhud');
    },
    hs2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.2)+palm(55,150,.9)+palm(95,150,.7)+palm(270,150,.85)+'';
      return A(s,"The Prophet's ﷺ mosque among the palms of Madinah");
    },
    aa2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 160 Q160 145 320 160 L320 190 L0 190z" fill="#5a9bb8"/><path d="M200 150 l40 -60 l40 60z" fill="#d9bd80"/><path d="M250 150 l25 -36 l25 36z" fill="#c9a96a"/>'+palm(70,150,.9)+palm(120,150,.7);
      return A(s,'Palms by the River Nile in Egypt');
    },
    sb_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.15)+palm(60,150,.85)+palm(110,150,.7)+palm(270,150,.85)+'';
      return A(s,'A mosque among the palms of Basra');
    },
    th2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(170,152,1.15)+palm(60,150,.8)+palm(285,150,.75)+'<path d="M0 165 Q160 150 320 168 L320 190 L0 190z" fill="#7fb3c8"/>';
      return A(s,'The great mosque of Kufa by the river');
    },
    mk2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.2)+palm(55,150,.9)+palm(95,150,.7)+palm(270,150,.85)+'';
      return A(s,"The Prophet's ﷺ mosque among the palms of Madinah");
    },
    ly_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 160 Q160 145 320 160 L320 190 L0 190z" fill="#5a9bb8"/><path d="M200 150 l40 -60 l40 60z" fill="#d9bd80"/>'+palm(70,150,.9)+palm(120,150,.7);
      return A(s,'Palms by the River Nile in Egypt');
    },
    uy_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M40 150 l40 -60 l40 60z M200 150 l45 -70 l45 70z" fill="#a89574"/><rect x="138" y="96" width="46" height="54" fill="#2a2420"/><rect x="138" y="108" width="46" height="6" fill="'+AC.gold+'"/>';
      return A(s,"The Ka'bah among the hills of Makkah");
    },
    ah2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 160 Q160 146 320 162 L320 190 L0 190z" fill="#7fb3c8"/>'+mosque(160,150,1.1)+palm(60,150,.8)+palm(270,150,.8)+'';
      return A(s,'A mosque by the river in Baghdad');
    },
    bk_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(170,152,1.15)+'<rect x="40" y="110" width="22" height="40" fill="#c9a978"/><rect x="260" y="104" width="26" height="46" fill="#c9a978"/>'+palm(100,150,.7);
      return A(s,'A mosque among the walls of Bukhara');
    },
    ms_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 150 l60 -50 l50 30 l60 -45 l70 40 l80 -30 L320 150z" fill="#a9b6a0"/>'+mosque(160,152,1.05)+palm(60,150,.75);
      return A(s,'A mosque below the hills of Nishapur');
    },
    im_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 150 l80 -60 l70 40 l70 -55 l100 75z" fill="#b8c2c9"/><path d="M62 104 l18 -14 l18 14z M200 99 l20 -14 l20 14z" fill="#fff"/>'+mosque(150,152,1);
      return A(s,'The snowy mountains above Qazwin');
    },
    ad3_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(160,152,1.15)+palm(60,150,.85)+palm(100,150,.65)+palm(265,150,.85)+'';
      return A(s,'A mosque among the palms');
    },
    tm_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 160 Q160 146 320 162 L320 190 L0 190z" fill="#7fb3c8"/>'+mosque(170,150,1.1)+palm(70,150,.8)+palm(270,150,.7);
      return A(s,'A mosque by the great river at Tirmidh');
    },
    ns_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 160 Q160 145 320 160 L320 190 L0 190z" fill="#5a9bb8"/><path d="M200 150 l40 -60 l40 60z" fill="#d9bd80"/>'+palm(70,150,.9)+palm(120,150,.7);
      return A(s,'The Nile in Egypt, where he lived');
    },
    aam_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<rect x="95" y="70" width="130" height="90" rx="6" fill="#f3e6c4" stroke="#b89b62" stroke-width="3"/><path d="M112 92 h96 M112 108 h96 M112 124 h80 M112 140 h60" stroke="#8a6d3b" stroke-width="3"/><path d="M215 60 L240 135" stroke="#5b3b1e" stroke-width="5" stroke-linecap="round"/>';
      return A(s,'A scroll covered in writing, with a pen');
    },
    sub_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.2)+palm(55,150,.9)+palm(95,150,.7)+palm(270,150,.85)+'';
      return A(s,'A mosque among the palms of Madinah');
    },
    nf_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.2)+palm(55,150,.9)+palm(95,150,.7)+palm(270,150,.85)+'';
      return A(s,"The Prophet's mosque among the palms of Madinah");
    },
    at2_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M40 150 l40 -60 l40 60z M200 150 l45 -70 l45 70z" fill="#a89574"/><rect x="138" y="96" width="46" height="54" fill="#2a2420"/><rect x="138" y="108" width="46" height="6" fill="'+AC.gold+'"/>';
      return A(s,"The Ka'bah among the hills of Makkah");
    },
    md_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.15)+palm(60,150,.85)+palm(110,150,.7)+palm(270,150,.85)+'';
      return A(s,'A mosque among the palms of Basra');
    },
    qt_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 150 L60 80 L120 150z M90 150 L170 60 L250 150z M210 150 L280 90 L340 150z" fill="#8f9a7a"/><path d="M155 78 L170 60 L185 78z" fill="#fff"/>'+mosque(160,152,.8)+'';
      return A(s,'A small mosque among the mountains near Balkh');
    },
    aq_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(170,152,1.15)+palm(60,150,.8)+palm(285,150,.75)+'<path d="M0 165 Q160 150 320 168 L320 190 L0 190z" fill="#7fb3c8"/>';
      return A(s,'A mosque by the river at Kufa');
    },
    ah3_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(170,152,1.15)+palm(60,150,.8)+palm(285,150,.75)+'<path d="M0 165 Q160 150 320 168 L320 190 L0 190z" fill="#7fb3c8"/>';
      return A(s,'A mosque by the river at Kufa');
    },
    ii_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.2)+palm(55,150,.9)+palm(95,150,.7)+palm(270,150,.85)+'';
      return A(s,"The Prophet's mosque among the palms of Madinah");
    },
    kh_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+mosque(165,152,1.15)+palm(60,150,.85)+palm(110,150,.7)+palm(270,150,.85)+'';
      return A(s,'A mosque among the palms of Basra');
    },
    sf_cover:function(){
      var s='<rect width="320" height="190" fill="'+AC.sky+'"/>'+cloud(80,40,1)+'<rect y="150" width="320" height="40" fill="'+AC.sand+'"/>'+'<path d="M0 158 Q160 146 320 158 L320 190 L0 190z" fill="#5a9bb8"/>'+palm(60,150,.85)+palm(250,150,.8)+mosque(150,150,.9)+'';
      return A(s,'A mosque by the sea at Gaza');
    }
  };

  return ART;
})();

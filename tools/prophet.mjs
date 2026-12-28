  /* The Prophet's ﷺ line: the scenes from the Companions' stories in which they are with him, in time order.
     Each scene is the same one told in that Companion's story, and links back to it. */
export default function prophetStory(STORY){
    var picks=[
    /* The first revelation comes before the first Muslims of the same year. */
    ['khadijah',1],['khadijah',3],['khadijah',4],['khadijah',5],['khadijah',6],['khadijah',7],['khadijah',8],['khadijah',9],['khadijah',10],['khadijah',11],['khadijah',12],['zayd-h',2],['zayd-h',3],['zayd-h',4],['zayd-h',5],['zayd-h',9],['zayd-h',10],['zayd-h',11],['zayd-h',12],
    ['saad',4],['saad',5],['saad',6],['saad',7],['saad',8],['masud',0],['masud',1],['masud',4],['masud',5],['masud',6],['masud',7],['masud',8],['masud',9],['masud',10],['masud',11],['talha',0],['talha',2],['talha',3],['talha',4],['talha',5],['talha',6],['talha',7],['talha',8],['talha',9],
    ['asma',1],['asma',3],['asma',4],['asma',6],['asma',7],['asma',8],['muadh',2],['abdurrahman',0],['abdurrahman',2],['abdurrahman',3],['abdurrahman',5],['abdurrahman',6],['abdurrahman',8],['jahsh',3],
    ['jahsh',4],['jahsh',5],['jahsh',7],['jahsh',8],
    ['abu-ubayda',0],['abu-ubayda',1],['abu-ubayda',3],['abu-ubayda',4],['abu-ubayda',5],['abu-ubayda',6],['jahsh',10],['zayd-t',2],
    ['umm-salama',7],['umm-salama',9],['abbas',1],['zayd-t',3],
    ['umm-habiba',5],['umm-habiba',6],['abbas',2],['jafar',7],
    ['muadh',3],['jafar',10],['jafar',11],
    ['salman',7],['salman',8],['abu-dharr',3],['abu-dharr',5],['abu-dharr',6],['abu-dharr',7],['abu-dharr',8],['abu-dharr',9],['abu-dharr',10],['abu-dharr',11],
    ['umm-maktum',1],['umm-maktum',2],['umm-maktum',4],['umm-maktum',5],
    ['abu-hurayra',2],['abu-hurayra',3],['abu-hurayra',4],
    ['hudhayfa',1],['hudhayfa',2],['hudhayfa',3],['hudhayfa',4],['hudhayfa',5],['hudhayfa',6],
    ['tufayl',1],['tufayl',2],['tufayl',4],['tufayl',5],['tufayl',6],
    ['thumama',1],['thumama',2],['thumama',3],['thumama',5],
    ['abu-ayyub',0],['abu-ayyub',1],['abu-ayyub',2],
    ['ikrima',3],['ikrima',5],['ikrima',6],
    ['suhayb',2],['suhayb',5],
    ['usama',1],['usama',2],['usama',4],['usama',5],
    ['khabbab',3],['khabbab',6],['khabbab',7],['khabbab',8],
    ['ibn-salam',1],['ibn-salam',2],['ibn-salam',3],['ibn-salam',4],
    ['suraqa',0],['suraqa',2],['suraqa',3],['suraqa',5],
    ['ibn-hudhafa',0],['ibn-hudhafa',1],['ibn-hudhafa',2],
    ['umayr',3],['umayr',4],['umayr',6],
    ['jamuh',4],['jamuh',5],
    ['adi',2],['adi',4],['adi',5],
    ['abu-talha',2],
    ['hakim',1],['hakim',3],
    ['rabia',0],['rabia',1],['rabia',2],['rabia',3],
    ['safiyya',1],['safiyya',3],
    ['thabit-q',1],['thabit-q',2],['thabit-q',3],
    ['zayd-khayr',2],['zayd-khayr',3],['zayd-khayr',4],
    ['usayd',2],['usayd',3],['usayd',4],
    ['numan',0],
    ['umayr-s',3],
    ['abu-sufyan-h',2],['abu-sufyan-h',3],['abu-sufyan-h',4],
    ['uqbah',0],['uqbah',1],
    ['habib',1],['habib',2],
    ['wahshi',3],
    ['abbad',1],['abbad',2],
    ['abu-al-as',2],['abu-al-as',4],['abu-al-as',5],
    ['asim',2],['asim',3],
    ['utbah',0],['utbah',4],
    ['nuaym',4],['nuaym',7],
    ['fayruz',0],['fayruz',2],
    ['ibn-umar',1],['ibn-umar',2],['ibn-umar',3],
    ['abu-musa',0],['abu-musa',1],['abu-musa',2],
    ['aisha',1],['aisha',2],['aisha',5],['aisha',7],['aisha',8],['aisha',9],
    ['nuayman',1],['nuayman',2],
    ['barakah',0],['barakah',1],['barakah',2],['barakah',3],['barakah',7],['barakah',8],['barakah',9],['barakah',10],
    ['fatimah',0],['fatimah',1],['fatimah',2],['fatimah',3],['fatimah',4],['fatimah',6],['fatimah',7],['fatimah',8],['fatimah',9],['fatimah',10],['fatimah',11],['fatimah',12],
    ['julaybib',1],['julaybib',2],
    ['maslamah',2],['maslamah',3],['maslamah',4],
    ['musab',2],['musab',3],['musab',4],['musab',5],
    ['rumaysa',2],['rumaysa',3],['rumaysa',4],['rumaysa',5],
    ['salim',2],
    ['suhayl',0],['suhayl',1],['suhayl',2],
    ['ubayy',1],['ubayy',2],
    ['sawdah',1],['sawdah',2],['sawdah',3],['sawdah',4],
    ['hafsah',2],
    ['zaynab-k',2],
    ['zaynab-j',2],['zaynab-j',3],
    ['juwayriyah',1],['juwayriyah',2],['juwayriyah',3],
    ['safiyyah-h',1],['safiyyah-h',2],['safiyyah-h',3],['safiyyah-h',4],
    ['maymunah',1],['maymunah',2],['maymunah',3],
    ['sumayyah',3],['sumayyah',5],['sumayyah',6],
    ['fatimah-asad',0],['fatimah-asad',2],['fatimah-asad',5],['fatimah-asad',6],['fatimah-asad',7],
    ['umm-ruman',5],['umm-ruman',6],
    ['umm-haram',0],['umm-haram',2],
    ['umm-ammarah',0],['umm-ammarah',1],
    ['rubayyi',1],['rubayyi',2],
    ['furayah',1],['furayah',2],
    ['umm-hisham',1],
    ['asma-yazid',0],['asma-yazid',1],
    ['kabshah',2],
    ['umm-mundhir',2],
    ['umm-waraqah',0],
    ['ibn-rawahah',1],['ibn-rawahah',4],['ibn-rawahah',8],['salamah-akwa',1],['salamah-akwa',2],['salamah-akwa',3],['salamah-akwa',8],['abu-said',3],['abu-said',4],['ibn-mazun',6],['ibn-mazun',8],['hanzalah',5],['ibn-fuhayrah',3],['ibn-fuhayrah',5],
    ['najashi',11],['najashi',12],['uways',1],
    ['anas-nadr',3],['anas-nadr',5],['anas-nadr',6],['khawlah',3],['khawlah',4],['khawlah',5],['khawlah',6],['khuzaymah',1],['khuzaymah',2],['khuzaymah',3],['khuzaymah',4],['ubadah',0],['ubadah',5],['zayd-arqam',3],['zayd-arqam',4],['zayd-arqam',5],['zayd-arqam',7],['mughirah',1],['mughirah',3],['mughirah',4],['mughirah',8],
    ['arqam',1],['arqam',2],['arqam',5],['miqdad',3],['miqdad',5],['miqdad',7],['miqdad',8],['zaynab',7],['ruqayyah',5],['umm-kulthum',6],
    ['said',3],['said',7],['said',8],
    ['umar',0],['umar',1],['umar',2],
    ['uthman',1],['uthman',2],['uthman',3],
    ['ali',1],['ali',2],['ali',3],['ali',4],
    ['hasan',0],['hasan',1],
    ['abu-bakr',0],['abu-bakr',1],['abu-bakr',2],['abu-bakr',3],['abu-bakr',4],['abu-bakr',5],['abu-bakr',6],['abu-bakr',7],['abu-bakr',8],['abu-bakr',9],
    ['muawiyah',1],
    ['ibn-zubayr',0],['ibn-zubayr',1],
    ['aisha',3],['aisha',4],['aisha',6],
    ['umm-salama',10],
    ['umm-habiba',7],['umm-habiba',8],
    ['zubayr',1],
    ['khalid',2],
    ['saad-muadh',1],['saad-muadh',2],
    ['ammar',1],
    ['husayn',0],['husayn',1],
    ['jarir',0],['jarir',1],
    ['abbas-am',0],['abbas-am',1],['abbas-am',2]
  ], sc=[];
    picks.forEach(function(k,n){
      var d=STORY[k[0]], x=d&&d.scenes[k[1]]; if(!x){return}
      var c={}; for(var key in x){c[key]=x[key]}
      c.from=k[0]; c.fi=k[1]; c.fname=d.name.replace(/ \(.*\)$/,''); c.n=n; sc.push(c);
    });
    sc.sort(function(a,b){return a.v-b.v||a.n-b.n});
    var nScenes=sc.length, nFrom=Object.keys(sc.reduce(function(o,c){o[c.from]=1;return o},{})).length;
    /* Scenes next to each other from the same Companion's story are one page here, so the line has fewer pages.
       Each scene keeps its own title and text on that page. Only the Prophet's line does this. */
    var grouped=[];
    sc.forEach(function(c){
      var last=grouped[grouped.length-1];
      if(last&&last.from===c.from){last.parts.push(c)}
      else{grouped.push({from:c.from,fi:c.fi,fname:c.fname,v:c.v,when:c.when,art:c.art,parts:[c]})}
    });
    grouped.forEach(function(g){
      var a=g.parts[0], z=g.parts[g.parts.length-1];
      g.title=g.parts.map(function(p){return p.title}).join(' · ');
      var nums=[];g.parts.forEach(function(p){String(p.pg||'').split('–').forEach(function(x){if(Number(x)>0){nums.push(Number(x))}})});
      var lo=Math.min.apply(null,nums), hi=Math.max.apply(null,nums); g.pg=!nums.length?'':(lo===hi?String(lo):lo+'–'+hi);
      if(g.parts.length===1){for(var k in a){if(!(k in g)){g[k]=a[k]}}g.parts=null}
    });
    sc=grouped;
    STORY.prophet={short:'the Prophet ﷺ',name:'The Prophet Muhammad ﷺ',ar:'مُحَمَّدُ بْنُ عَبْدِ اللَّهِ',rad:'صلى الله عليه وسلم',born:-53,died:11,
      tnote:'Each scene is taken from one Companion\'s story in this timeline, retold from the book صور من حياة الصحابة or from the English books Companions of the Prophet by Abdul Wahid Hamid and Great Women of Islam by Mahmood Ahmad Ghadanfar, or written from the classical books of hadith and history. Tap the button under a scene to read that Companion\'s whole story.',
      cover:{art:'pr_cover',
        kid:'This is the story of the Prophet ﷺ, told through the Companions who were with him. In each scene you meet one of them: a boy who looked after sheep, a young archer, a mother waiting for news, a soldier holding a banner. Put together, their stories follow the life of the Prophet ﷺ from Makkah to Madinah. Come and follow it, one scene at a time.',
        adult:'These are the scenes from the Companions\' stories in which they are with the Prophet ﷺ, set in time order. Together they tell the Seerah through the people who lived it beside him: in Makkah before and after the revelation, on the Hijra, and in Madinah up to his last years. Each scene is retold from that Companion\'s story, and its date is worked out from what the story tells, so the dates are approximate.',
        facts:[nScenes+' scenes','From '+nFrom+' Companions\' stories','In time order'],quotes:[]},
      scenes:sc};
    return STORY.prophet;
}

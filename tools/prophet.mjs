  /* The Prophet's ﷺ line: the scenes from the Companions' stories in which they are with him, in time order.
     Each scene is the same one told in that Companion's story, and links back to it. */
export default function prophetStory(STORY){
    /* [year on the line, scenes in the order they happened]. "khadijah 0 1" is the first two scenes of
       Khadijah's story (counting from 0). The order here is the order on the page: nothing sorts it.
       When a scene needs the one before or after it to make sense, list them side by side, so they share a page. */
    var order=[
    [-53,'barakah 0'],
    [-47,'barakah 1'],
    [-45,'barakah 2; fatimah-asad 0'],
    [-28,'khadijah 0 1; barakah 3'],
    [-26,'hakim 1; khadijah 2'],
    [-19,'zayd-h 0 1 2 3'],
    [-18,'said 0 2 3'],
    [-15,'fatimah-asad 2; ali 0'],
    [-13,'khadijah 3 4'],
    [-13,'zayd-h 4; khadijah 5; abu-bakr 0; fatimah 0; abdurrahman 0; abu-ubayda 0; ali 1; masud 0 1'],
    [-12,'utbah 0; abu-dharr 1 2 3 4; ali 2; zubayr 1'],
    [-11,'sumayyah 1 3; arqam 1 2; ammar 1'],
    [-10,'fatimah 1; tufayl 0 1 2; zayd-h 5'],
    [-9,'abu-bakr 1; sumayyah 4 5; ammar 3; khabbab 3; khadijah 6; umm-maktum 1 2; fatimah 2'],
    [-8,'jafar 1 2 3 4 5; masud 4'],
    [-7,'hamzah 1 2; umar 0 1 2; abu-bakr 2'],
    [-5,'khadijah 7; tufayl 4 5'],
    [-4,'fatimah 3'],
    [-3,'khadijah 8; sawdah 1'],
    [-1,'abu-bakr 4; ubadah 0; musab 3 4; saad-muadh 0; umm-ammarah 0; muadh 0; abbas-am 0; abu-dharr 5'],
    [0,'ali 3; asma 1; abu-bakr 5 6; ibn-fuhayrah 2 3; suraqa 2 3 4; zubayr 3'],
    [1,'abu-ayyub 1 2 3 4 5; rubayyi 0; suhayb 4 5; ibn-salam 1 2 3 4; thabit-q 0; uqbah 0 1; jahsh 2 3'],
    [1,'abdurrahman 2; ammar 4; bilal 2 3; asma 3; ibn-fuhayrah 5; salman 4 5 6; ibn-rawahah 1; ibn-mazun 6'],
    [1,'aisha 1; rumaysa 2; ubayy 1; aisha 2 3; umm-maktum 4 5; saad 4; masud 5; zayd-t 0 1; umm-hisham 2; asma-yazid 0; uthman 2'],
    [2,'jahsh 4; utbah 4; jahsh 5 6; hudhayfa 0; miqdad 3; umm-waraqah 1 2; uthman 3; abu-bakr 7; ali 4; hamzah 7; zubayr 5; bilal 5; umar 5; saad 5; umm-hisham 3'],
    [2,'anas-nadr 1 2 3; said 7; talha 2; musab 7; umayr 1 2 3 4 6; abu-al-as 3; suhayl 1'],
    [2,'fatimah 4; ali 5; sawdah 3; abdurrahman 3; umm-maktum 6 7; ibn-mazun 8; zayd-t 3; rubayyi 2 3; rabia 1; jamuh 6; ibn-salam 5; abu-darda 0 1; uqbah 2; hamzah 6'],
    [3,'hafsah 3 4; maslamah 2; hanzalah 2 3; jamuh 8 9 10; musab 8 9; saad 6; hamzah 8; wahshi 0 1; talha 3 4; abu-talha 2 3; umm-ammarah 2 3; abdurrahman 5; abu-ubayda 1'],
    [3,'anas-nadr 5 6 7; hudhayfa 1; jamuh 11 12; jahsh 7 8; safiyya 3; hamzah 9 10; fatimah 7; hanzalah 5; zubayr 6; hamzah 11'],
    [3,'masud 6; asma 4; hasan 0; ali 6; fatimah 6; ali 7; julaybib 0 1 2 3; fatimah-asad 5; muadh 3; umm-waraqah 3; rumaysa 6; ubayy 2'],
    [4,'asim 3 4 5 6 7; abbad 3; umm-salama 5 6 7; zaynab-k 2 3; khadijah 10; khadijah 11; masud 7; usama 1 2; rabia 2 3; barakah 7; rumaysa 7; ubayy 3'],
    [4,'fatimah-asad 6 7; miqdad 5; masud 8; zayd-t 4; abu-dharr 6; husayn 0; abu-talha 5; rubayyi 5; salman 7; zubayr 7'],
    [5,'zaynab-j 1 2 3 4 5; umm-salama 8; ibn-rawahah 4; sumayyah 6; usama 3; zubayr 8; salman 8; numan 0 1; nuaym 2 3 6; ubayy 5; hudhayfa 4 5; ibn-umar 1; saad-muadh 1 2'],
    [5,'khuzaymah 1 2 3 4; barakah 8; fatimah 8; arqam 5; aisha 4; nuayman 3; umar 6 7; uthman 5'],
    [5,'juwayriyah 1 2 3 5; zayd-arqam 3 4 5; aisha 5; aisha 7; zaynab-j 6; umm-ruman 5; umm-haram 4 5; muadh 4; abu-talha 6 7; umm-waraqah 5; rabia 4 5; uqbah 3 4'],
    [6,'ibn-hudhafa 1 2; suhayl 2; khalid 1; mughirah 1; uthman 6; salamah-akwa 1 2; suhayl 3; umm-salama 9'],
    [6,'ali 9; umar 8; abdurrahman 6; abu-ubayda 3; khawlah 1 2 3 4 5 6; asma 6; khabbab 7; ibn-salam 8; suhayb 6; hafsah 6; ibn-umar 2; aisha 6; barakah 9; fatimah 9; juwayriyah 6; abu-al-as 5 6; umm-mundhir 6 7; ubadah 5; miqdad 7; khadijah 12; zayd-h 9; masud 9; talha 5; muadh 5; salman 9; ammar 6'],
    [7,'abbad 6 7; usayd 8; thabit-q 3 4; ibn-hudhafa 3 4; umm-habiba 3 4; salamah-akwa 3; ali 10; safiyyah-h 2 3 4 5; jafar 6 7; bilal 7; abu-musa 1 2 3 4; tufayl 6; abu-hurayra 1; abu-al-as 9 10'],
    [7,'maymunah 1; ibn-rawahah 8; zayd-h 10; hamzah 12; zaynab-j 7; masud 10; khabbab 8; barakah 10; julaybib 4 5; umm-ruman 6; salamah-akwa 8; abu-said 3; zaynab 7; furayah 3 4 5; salman 10; uqbah 5; numan 2; juwayriyah 7; thumama 1 2 3 4 5; hakim 4; hasan 1 2 3; husayn 1; abu-bakr 9; bilal 8; ammar 7'],
    [8,'usama 4; numan 3; abbas 1 2; khalid 3; zayd-h 11; khalid 4; jafar 10 11; saad 7; masud 11; talha 6; asma 7; abu-ubayda 4; umm-habiba 5'],
    [8,'suhayb 7; abu-sufyan-h 3 4; suhayl 4; ikrima 4 5 6; tufayl 7; salim 5; abu-sufyan-h 5 6; abbas-am 1; usama 5 6 7; rumaysa 9 10 11; abu-musa 5; suraqa 7; hakim 6 7; suhayl 5; zubayr 9; khalid 5; bilal 9 10; khalid 6 7'],
    [8,'abu-dharr 7 8 9 10; abu-hurayra 3 4; ibn-umar 3; aisha 8; fatimah 10; sawdah 4; juwayriyah 8; safiyyah-h 6; maymunah 2 3; asma-yazid 7; miqdad 8; said 8; hasan 4; abu-bakr 10; ibn-zubayr 1; husayn 2; abu-ayyub 7; abu-talha 8; bara 3; rabia 6; uqbah 6'],
    [9,'salim 6; talha 7 8; adi 2 4 5 6; zayd-khayr 2 3 4; thabit-q 7 8 9; abu-hurayra 5 6; juwayriyah 9; abu-ubayda 5 6; abu-dharr 11; muadh 6; wahshi 3 4; maslamah 5; usayd 10'],
    [9,'uthman 7; abu-bakr 11; ali 11; mughirah 3; abdurrahman 8; umayr-s 1 2 3 4 5 6; talha 9; hudhayfa 7; khalid 9 10'],
    [9,'umm-kulthum 6; najashi 12; uways 1; zayd-arqam 7; ibn-umar 4; abu-musa 6 7; aisha 9 10; maymunah 4 5; safiyyah-h 7; abu-sufyan-h 7; hakim 8; abu-said 4; abbas-am 2; muawiyah 1; umm-habiba 6 7; ibn-hudhafa 5; abbas 3 4; habib 2; muadh 7; ikrima 7; hasan 5 6 7; husayn 3 4; bilal 11'],
    [10,'usayd 12; abbas 5; usama 8; salim 7; hafsah 8; jarir 0 1; mughirah 8; muadh 8 9; abu-talha 9; habib 3; saad 8; sawdah 5; ibn-hudhafa 6; safiyyah-h 8; maymunah 6; abu-musa 8; asma 8; fayruz 1 2 3; numan 4; nuaym 8; adi 7; suraqa 8; suhayl 7; salama-qays 1; ali 12; uthman 8'],
    [11,'uqbah 7; fayruz 6; suraqa 9; maymunah 7; safiyyah-h 9; usama 9 10; abu-bakr 12; fatimah 11; aisha 11; abu-bakr 13; fatimah 12; ali 13'],
    [11,'abu-bakr 14 15'],
    [12,'abu-bakr 16'],
    [13,'abu-bakr 17; umar 12']
    ], sc=[];
    order.forEach(function(row){
      row[1].split(';').forEach(function(g){
        var k=g.trim().split(/\s+/), id=k.shift(), d=STORY[id];
        k.forEach(function(i){
          var x=d&&d.scenes[i]; if(!x){return}
          var c={}; for(var key in x){c[key]=x[key]}
          c.v=row[0]; c.from=id; c.fi=Number(i); c.fname=d.name.replace(/ \(.*\)$/,''); sc.push(c);
        });
      });
    });
    var nScenes=sc.length, nFrom=Object.keys(sc.reduce(function(o,c){o[c.from]=1;return o},{})).length;
    /* Scenes next to each other from the same Companion's story are one page here, so the line has fewer pages.
       Each scene keeps its own title and text on that page. Only the Prophet's line does this. */
    var grouped=[];
    sc.forEach(function(c){
      var last=grouped[grouped.length-1];
      if(last&&last.from===c.from&&last.v===c.v){last.parts.push(c)}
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
      tnote:'Each scene is taken from one Companion\'s story in this timeline, written from the classical books of hadith and history. Tap the button under a scene to read that Companion\'s whole story.',
      cover:{art:'pr_cover',
        kid:'This is the story of the Prophet ﷺ, told through the Companions who were with him. In each scene you meet one of them: a boy who looked after sheep, a young archer, a mother waiting for news, a soldier holding a banner. Put together, their stories follow the life of the Prophet ﷺ from Makkah to Madinah. Come and follow it, one scene at a time.',
        adult:'These are the scenes from the Companions\' stories in which they are with the Prophet ﷺ, set in time order. Together they tell the Seerah through the people who lived it beside him: in Makkah before and after the revelation, on the Hijra, and in Madinah up to his last years. Each scene is retold from that Companion\'s story, and its date is worked out from what the story tells, so the dates are approximate.',
        facts:[nScenes+' scenes','From '+nFrom+' Companions\' stories','In time order'],quotes:[]},
      scenes:sc};
    return STORY.prophet;
}

/* Runs before the page is drawn, so a chosen Light or Dark look does not flash. */
try{var t=localStorage.getItem('seerahTheme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}

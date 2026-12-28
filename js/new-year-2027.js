(() => {
  'use strict';
  function season(date) {
    const parts = new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/Volgograd',month:'2-digit',day:'2-digit'}).formatToParts(date);
    const key = Number(parts.find(p=>p.type==='month').value)*100 + Number(parts.find(p=>p.type==='day').value);
    if(key>=1203 || key<=220) return 'new-year';
    if(key>=221 && key<=224) return 'feb-23';
    if(key>=306 && key<=309) return 'march-8';
    if(key>=507 && key<=510) return 'may-9';
    if(key>=610 && key<=613) return 'june-12';
    return '';
  }
  const themes = {
    'new-year': ['srp-new-year-2027-v3.webp',1670,775,''],
    'feb-23': ['srp-feb-23.webp',1424,712,'С Днём защитника Отечества!'],
    'march-8': ['srp-march-8.webp',1424,712,'С 8 Марта!'],
    'may-9': ['srp-may-9.webp',1424,712,'С Днём Победы!'],
    'june-12': ['srp-june-12.webp',1424,712,'С Днём России!']
  };
  let active, generation=0, snow, banner;
  const strip=document.body.querySelector(':scope > div:first-child');
  const originalStrip=strip?.textContent;
  function refresh() {
    const current=season(new Date());
    if(current===active)return;
    active=current;
    const token=++generation;
    snow?.remove(); banner?.remove();
    document.body.classList.remove('srp-holiday','srp-holiday-photo');
    if(strip?.classList.contains('srp-holiday-strip')){
      strip.classList.remove('srp-holiday-strip');strip.textContent=originalStrip;
    }
    if(!current)return;
    if(current==='new-year'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      snow=document.createElement('div');snow.className='srp-snow';snow.setAttribute('aria-hidden','true');
      for(let i=0;i<(innerWidth<768?22:48);i++){const f=document.createElement('i');const s=2+Math.random()*4;Object.assign(f.style,{left:Math.random()*100+'%',width:s+'px',height:s+'px',animationDuration:8+Math.random()*12+'s',animationDelay:-Math.random()*20+'s',opacity:.25+Math.random()*.5});snow.append(f);}
      document.body.append(snow);
    }
    if(!/^\/(?:index\.html)?$/.test(location.pathname))return;
    const hero=document.querySelector('.hero');if(!hero)return;
    const [file,width,height,greeting]=themes[current];
    const img=new Image();img.fetchPriority="high";img.alt=greeting;img.width=width;img.height=height;img.className='srp-holiday-banner';
    img.onload=()=>{
      if(token!==generation)return;
      banner=img;hero.prepend(img);document.body.classList.add('srp-holiday');
      document.documentElement.classList.remove('srp-new-year-loading');
      if(current!=='new-year')document.body.classList.add('srp-holiday-photo');
      if(current==='new-year'&&strip&&originalStrip.includes('НАБОР')){
        const year=Number(new Intl.DateTimeFormat('en',{timeZone:'Europe/Volgograd',year:'numeric'}).format(new Date()))+(Number(new Intl.DateTimeFormat('en',{timeZone:'Europe/Volgograd',month:'numeric'}).format(new Date()))===12?1:0);
        strip.classList.add('srp-holiday-strip');strip.textContent='❄ С Новым '+year+' годом! Счастья, здоровья и больших спортивных побед! ❄';
      }
    };
    img.onerror=()=>{if(token===generation){document.documentElement.classList.remove('srp-new-year-loading');active=undefined;}};
    img.src='/assets/'+file;
  }
  refresh();
  setInterval(refresh,15000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
})();

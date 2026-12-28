(() => {
  'use strict';
  const now=Date.now();
  if(now<Date.parse('2026-12-27T00:00:00+03:00')||now>=Date.parse('2027-01-15T00:00:00+03:00'))return;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const snow=document.createElement('div');snow.className='srp-snow';snow.setAttribute('aria-hidden','true');
    for(let i=0;i<(innerWidth<768?22:48);i++){const f=document.createElement('i');const s=2+Math.random()*4;Object.assign(f.style,{left:Math.random()*100+'%',width:s+'px',height:s+'px',animationDuration:8+Math.random()*12+'s',animationDelay:-Math.random()*20+'s',opacity:.25+Math.random()*.5});snow.append(f);}
    document.body.append(snow);
  }
  if(!/^\/(?:index\.html)?$/.test(location.pathname))return;
  const hero=document.querySelector('.hero');if(!hero)return;
  const banner=new Image();banner.alt='';banner.width=1670;banner.height=775;banner.className='srp-holiday-banner';banner.setAttribute('aria-hidden','true');
  banner.onload=()=>{hero.prepend(banner);document.body.classList.add('srp-holiday');const strip=document.body.querySelector(':scope > div:first-child');if(strip&&strip.textContent.includes('НАБОР')){strip.classList.add('srp-holiday-strip');strip.textContent='❄ С Новым 2027 годом! Счастья, здоровья и больших спортивных побед! ❄';}};
  banner.src='/assets/srp-new-year-2027.webp';
})();

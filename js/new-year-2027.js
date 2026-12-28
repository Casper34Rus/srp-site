(() => {
  'use strict';
  const now=Date.now();
  if(now<Date.parse('2026-12-27T00:00:00+03:00')||now>=Date.parse('2027-01-15T00:00:00+03:00'))return;
  const snow=document.createElement('div');snow.className='srp-snow';snow.setAttribute('aria-hidden','true');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(let i=0;i<(innerWidth<768?22:48);i++){const f=document.createElement('i');const s=2+Math.random()*4;Object.assign(f.style,{left:Math.random()*100+'%',width:s+'px',height:s+'px',animationDuration:8+Math.random()*12+'s',animationDelay:-Math.random()*20+'s',opacity:.25+Math.random()*.5});snow.append(f);}
    document.body.append(snow);
  }
  if(!/^\/(?:index\.html)?$/.test(location.pathname))return;
  const hero=document.querySelector('.hero');if(!hero)return;
  document.body.classList.add('srp-holiday');
  const strip=document.body.querySelector(':scope > div:first-child');if(strip&&strip.textContent.includes('НАБОР')){strip.classList.add('srp-holiday-strip');strip.textContent='С Новым 2027 годом! Счастья, здоровья и новых спортивных побед!';}
  const decor=document.createElement('div');decor.className='srp-holiday-decor';decor.setAttribute('aria-hidden','true');
  const greeting=document.createElement('div');greeting.className='srp-holiday-greeting';greeting.innerHTML='С Новым <strong>2027</strong> годом!';decor.append(greeting);
  const ns='http://www.w3.org/2000/svg';
  function svgEl(tag,attrs){const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el;}
  const garland=svgEl('svg',{viewBox:'0 0 1200 90',preserveAspectRatio:'none',class:'srp-holiday-garland'});
  const defs=svgEl('defs',{});const glow=svgEl('radialGradient',{id:'srp-holiday-glow'});glow.append(svgEl('stop',{offset:'0','stop-color':'#fff8cd'}),svgEl('stop',{offset:'.3','stop-color':'#ffce65','stop-opacity':'.8'}),svgEl('stop',{offset:'1','stop-color':'#ffb341','stop-opacity':'0'}));defs.append(glow);garland.append(defs);
  const y=x=>9+28*Math.pow(Math.sin(x/1200*Math.PI*4),2);
  let d='M0 9';for(let x=10;x<=1200;x+=10)d+=' L'+x+' '+y(x);garland.append(svgEl('path',{d,fill:'none',stroke:'#c7a969','stroke-width':'1.5'}));
  for(let x=20;x<1200;x+=40){const g=svgEl('g',{class:'srp-holiday-bulb',style:'animation-delay:'+(-x/120)+'s'});g.append(svgEl('circle',{cx:x,cy:y(x)+8,r:14,fill:'url(#srp-holiday-glow)'}),svgEl('ellipse',{cx:x,cy:y(x)+8,rx:3.5,ry:5,fill:'#fff1ad'}));garland.append(g);}
  for(const side of [0,1200]){const dir=side===0?1:-1;for(let j=0;j<12;j++){const x=side+dir*j*13;const endX=x+dir*60;const endY=35-j*2;garland.append(svgEl('path',{d:'M'+x+' 0 L'+endX+' '+endY,stroke:'#244e42','stroke-width':3}));for(let k=1;k<7;k++){const t=k/7;const px=x+(endX-x)*t,py=endY*t;garland.append(svgEl('path',{d:'M'+(px-dir*16)+' '+(py+13)+' L'+px+' '+py+' L'+(px+dir*14)+' '+(py+15),stroke:k%2?'#37674f':'#729287','stroke-width':2,fill:'none'}));}}}
  decor.append(garland);
  const hat=svgEl('svg',{viewBox:'0 0 180 110',class:'srp-holiday-hat'});hat.append(svgEl('path',{d:'M22 84 Q25 16 84 9 Q137 6 153 68 L137 88 Q102 43 68 79Z',fill:'#b91e31',stroke:'#e65c61','stroke-width':2}),svgEl('path',{d:'M20 78 Q82 59 145 79 L143 97 Q80 78 21 97Z',fill:'#fff7ed'}),svgEl('circle',{cx:155,cy:76,r:15,fill:'#fff7ed'}));decor.append(hat);
  hero.append(decor);
})();

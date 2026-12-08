// Vòng lặp vẽ, danh sách số cá, bật/tắt layer, chế độ Auto.
(()=>{const $=i=>document.getElementById(i),cv=$('bowl'),ctx=cv.getContext('2d'),sel=$('count'),ul=$('layers');
const ORDER=['Water','Frame','Mask','Back','Fish','Front','Shine','Shadow','Audio','Logo','FPS','Needle'];
const D=FB.dpr=Math.min(window.devicePixelRatio||1,1.5);
cv.width=FB.W*D;cv.height=FB.H*D;
let warm=2;
['Auto',1,5,10,25,50,100,250,500,750,1000,1250,1500,1750,2000].forEach(v=>sel.add(new Option(v,v)));
sel.value=10;FB.setCount(10);
sel.onchange=()=>{if(sel.value==='Auto'){warm=2;FB.setCount(5)}else FB.setCount(+sel.value)};
ORDER.forEach(n=>{const L=FB.L[n],li=document.createElement('li'),b=document.createElement('button');
  b.textContent=n;b.className='on';b.setAttribute('aria-pressed','true');
  b.onclick=()=>{L.on=!L.on;b.className=L.on?'on':'';b.setAttribute('aria-pressed',L.on);L.toggle&&L.toggle(L.on)};
  li.append(b);ul.append(li)});
const layers=ORDER.map(n=>FB.L[n]);
function auto(f){if(sel.value!=='Auto')return;if(warm>0){warm--;return}
  let c=FB.count;c=f>=57?Math.ceil(c*1.25):f<45?Math.floor(c*.8):c;c=Math.max(1,Math.min(2000,c));
  if(c!==FB.count)FB.setCount(c)}
let last=performance.now(),n=0,acc=0;
function frame(now){const raw=(now-last)/1e3,dt=Math.min(raw,.1);last=now;
  ctx.setTransform(D,0,0,D,0,0);ctx.clearRect(0,0,FB.W,FB.H);
  for(const L of layers)if(L.on&&L.draw)L.draw(ctx,now/1e3,dt);
  n++;acc+=raw;if(acc>=.5){const f=n/acc;n=0;acc=0;FB.onFps(f);auto(f)}
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();

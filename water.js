// Layer Water (nước sáng, gợn ánh sáng nhỏ trôi chậm) và Mask (cắt theo hình bình).
(()=>{const{W,H}=FB;
const tex=n=>{const c=document.createElement('canvas');c.width=W>>1;c.height=H>>1;const x=c.getContext('2d');
  for(let i=0;i<n;i++){const px=Math.random()*c.width,py=Math.random()*c.height,r=6+Math.random()*20,l=Math.random()<.55,
    k=l?'255,255,255':'0,125,200',g=x.createRadialGradient(px,py,0,px,py,r);
    g.addColorStop(0,`rgba(${k},${l?.2:.14})`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}
  return c};
const A=tex(520),B=tex(520);
FB.add('Water',{draw(c,t){const g=c.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#8be9ff');g.addColorStop(.55,'#62d6fb');g.addColorStop(1,'#2fb1ea');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.globalAlpha=.85;c.drawImage(A,-30+Math.sin(t*.35)*16,-30+Math.cos(t*.27)*12,W+60,H+60);
  c.globalAlpha=.7;c.drawImage(B,-30+Math.cos(t*.3)*18,-30+Math.sin(t*.22)*14,W+60,H+60);c.globalAlpha=1}});
FB.add('Mask',{draw(c){c.save();c.globalCompositeOperation='destination-in';FB.path(c);c.fillStyle='#000';c.fill();c.restore()}});
})();

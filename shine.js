// Layer Shine (ánh sáng phản chiếu mềm) và Shadow (bóng dưới đáy bình).
(()=>{const{cx,T,B,W}=FB;
FB.add('Shine',{draw(c,t){c.save();FB.path(c);c.clip();const a=.55+.12*Math.sin(t*.6);
  let g=c.createRadialGradient(cx+110,420,0,cx+110,420,200);
  g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,T,W,B-T);
  c.translate(cx-205,640);c.scale(.07,1);g=c.createRadialGradient(0,0,0,0,0,430);
  g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,430,0,7);c.fill();
  c.restore()}});
FB.add('Shadow',{draw(c){c.save();c.globalCompositeOperation='destination-over';c.translate(cx,B+2);c.scale(1,.1);
  const g=c.createRadialGradient(0,0,0,0,0,220);g.addColorStop(0,'rgba(0,0,0,.22)');g.addColorStop(.7,'rgba(0,0,0,.12)');g.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=g;c.beginPath();c.arc(0,0,220,0,7);c.fill();c.restore()}});
})();

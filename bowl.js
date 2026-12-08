// Layer Frame (viền thủy tinh), Back (thành sau + mặt nước), Front (thành trước).
(()=>{const{cx,T,B,YS,YW,W}=FB,PI=Math.PI;
FB.add('Frame',{draw(c){c.lineWidth=6;c.strokeStyle='rgba(150,215,240,.8)';FB.path(c);c.stroke();
  c.fillStyle='rgba(235,247,252,.55)';c.beginPath();c.ellipse(cx,T,158,18,0,0,2*PI);c.fill();
  c.lineWidth=4;c.strokeStyle='rgba(95,170,210,.75)';c.stroke();
  c.lineWidth=3;c.strokeStyle='rgba(60,150,200,.45)';c.setLineDash([36,8,5,8]);
  for(const r of[.88,.8]){c.beginPath();c.ellipse(cx,T+28,158*r,15,0,0,PI);c.stroke()}c.setLineDash([])}});
FB.add('Back',{draw(c){c.save();FB.path(c);c.clip();
  let g=c.createLinearGradient(0,T,0,YS);g.addColorStop(0,'rgba(245,251,254,.95)');g.addColorStop(1,'rgba(225,243,251,.85)');
  c.fillStyle=g;c.fillRect(0,T-40,W,YS-T+40);
  g=c.createLinearGradient(0,YS,0,YW);g.addColorStop(0,'rgba(30,105,165,.6)');g.addColorStop(1,'rgba(80,185,235,.28)');
  c.fillStyle=g;c.fillRect(0,YS,W,YW-YS);c.fillStyle='rgba(20,90,150,.35)';c.fillRect(0,YS,W,2);c.restore()}});
FB.add('Front',{draw(c){c.save();FB.path(c);c.clip();const g=c.createLinearGradient(cx-242,0,cx+242,0);
  g.addColorStop(0,'rgba(255,255,255,.7)');g.addColorStop(.1,'rgba(255,255,255,0)');
  g.addColorStop(.9,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.6)');
  c.fillStyle=g;c.fillRect(0,T,W,B-T);c.restore();
  c.lineWidth=6;c.strokeStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(cx,T,158,18,0,0,PI);c.stroke();
  c.lineWidth=2;c.strokeStyle='rgba(90,165,205,.6)';c.stroke()}});
})();

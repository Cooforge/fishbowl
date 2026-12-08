// Layer Fish: cá vàng vẽ chi tiết một lần thành sprite 8 khung đuôi (độ nét x2), rồi drawImage cho từng con.
(()=>{const{cx,hw}=FB,N=8,SW=140,SH=76,Q=2,TAU=Math.PI*2;let fish=[];
const spr=(()=>{const c=document.createElement('canvas');c.width=SW*Q*N;c.height=SH*Q;const x=c.getContext('2d');
  for(let f=0;f<N;f++){const s=Math.sin(f/N*TAU);x.save();x.scale(Q,Q);x.translate(f*SW+88,38);
    let g=x.createLinearGradient(-60,0,-20,0);g.addColorStop(0,'rgba(255,196,96,.35)');g.addColorStop(1,'rgba(255,140,30,.9)');
    x.fillStyle=g;x.beginPath();x.moveTo(-22,0);x.quadraticCurveTo(-40,-20+8*s,-60,-26+14*s);
    x.quadraticCurveTo(-46,-6+8*s,-47,2+8*s);x.quadraticCurveTo(-46,10+8*s,-58,24+14*s);x.quadraticCurveTo(-38,14+8*s,-22,0);x.fill();
    x.fillStyle='rgba(255,120,25,.8)';x.beginPath();x.moveTo(8,-12);x.quadraticCurveTo(2,-31,-17,-30);x.quadraticCurveTo(-11,-18,-14,-8);x.fill();
    g=x.createLinearGradient(0,-16,0,15);g.addColorStop(0,'#d9480f');g.addColorStop(.45,'#ff9a2e');g.addColorStop(1,'#ffd27a');
    x.fillStyle=g;x.beginPath();x.moveTo(32,0);x.bezierCurveTo(26,-16,-4,-17,-24,-4);x.lineTo(-24,4);x.bezierCurveTo(-4,17,26,14,32,0);x.fill();
    x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.ellipse(6,-8,17,3.2,-.05,0,TAU);x.fill();
    x.strokeStyle='rgba(180,70,10,.45)';x.lineWidth=1.2;x.beginPath();x.moveTo(15,-9);x.quadraticCurveTo(10,0,15,9);x.stroke();
    x.fillStyle='rgba(255,170,70,.8)';x.beginPath();x.moveTo(10,5);x.quadraticCurveTo(2,19+3*s,-8,18);x.quadraticCurveTo(-1,10,3,4);x.fill();
    x.fillStyle='#fff6df';x.beginPath();x.arc(22,-3.5,3.4,0,TAU);x.fill();x.fillStyle='#2b1408';x.beginPath();x.arc(22.8,-3.5,1.9,0,TAU);x.fill();
    x.restore()}
  return c})();
const make=()=>{const z=Math.random();return{x:cx+(Math.random()-.5)*300,y:380+Math.random()*700,z,s:.6+.55*z,
  v:(14+Math.random()*36)*(Math.random()<.5?-1:1)*(.6+z*.8),vy:(Math.random()-.5)*20,ph:Math.random()*TAU,fr:Math.random()*N}};
FB.setCount=n=>{while(fish.length<n)fish.push(make());fish.length=n;FB.count=n;document.getElementById('label').textContent=n+' Fish'};
FB.add('Fish',{draw(c,t,dt){const D=FB.dpr;
  for(const f of fish){f.x+=f.v*dt;f.ph+=dt*2;f.y=Math.max(380,Math.min(1090,f.y+Math.sin(f.ph*.5)*f.vy*dt));
    const m=hw(f.y)-36*f.s;if(f.x>cx+m){f.x=cx+m;f.v=-Math.abs(f.v)}else if(f.x<cx-m){f.x=cx-m;f.v=Math.abs(f.v)}
    f.fr=(f.fr+dt*(6+Math.abs(f.v)*.15))%N;const k=D*f.s;
    c.globalAlpha=.4+.55*f.z;c.setTransform(f.v>0?k:-k,Math.sin(f.ph)*.08*k,0,k,D*f.x,D*f.y);
    c.drawImage(spr,(f.fr|0)*SW*Q,0,SW*Q,SH*Q,-88,-38,SW,SH)}
  c.globalAlpha=1;c.setTransform(D,0,0,D,0,0)}});
})();

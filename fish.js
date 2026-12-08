// Layer Fish: cá vàng vẽ sẵn thành sprite 8 khung đuôi, rồi drawImage cho từng con.
(()=>{const{cx,hw}=FB,N=8,SW=72,SH=40,TAU=Math.PI*2;let fish=[];
const spr=(()=>{const c=document.createElement('canvas');c.width=SW*N;c.height=SH;const x=c.getContext('2d');
  for(let f=0;f<N;f++){const s=Math.sin(f/N*TAU);x.save();x.translate(f*SW+34,20);
    x.fillStyle='rgba(255,140,40,.75)';x.beginPath();x.moveTo(-12,0);
    x.quadraticCurveTo(-24,-4+s*6,-31,-13+s*9);x.quadraticCurveTo(-26,s*5,-31,13+s*9);x.quadraticCurveTo(-24,4+s*6,-12,0);x.fill();
    x.beginPath();x.moveTo(-2,-6);x.quadraticCurveTo(6,-18,14,-6);x.fill();
    const g=x.createLinearGradient(0,-8,0,8);g.addColorStop(0,'#e8641a');g.addColorStop(.6,'#ffa43a');g.addColorStop(1,'#ffd88a');
    x.fillStyle=g;x.beginPath();x.ellipse(4,0,21,8,0,0,TAU);x.fill();
    x.fillStyle='#5a2a10';x.beginPath();x.arc(18,-2,1.6,0,TAU);x.fill();x.restore()}
  return c})();
const make=()=>{const z=Math.random();return{x:cx+(Math.random()-.5)*300,y:380+Math.random()*700,z,s:.45+.75*z,
  v:(14+Math.random()*36)*(Math.random()<.5?-1:1)*(.6+z*.8),vy:(Math.random()-.5)*20,ph:Math.random()*TAU,fr:Math.random()*N}};
FB.setCount=n=>{while(fish.length<n)fish.push(make());fish.length=n;FB.count=n;document.getElementById('label').textContent=n+' Fish'};
FB.add('Fish',{draw(c,t,dt){const D=FB.dpr;
  for(const f of fish){f.x+=f.v*dt;f.ph+=dt*2;f.y=Math.max(380,Math.min(1090,f.y+Math.sin(f.ph*.5)*f.vy*dt));
    const m=hw(f.y)-30*f.s;if(f.x>cx+m){f.x=cx+m;f.v=-Math.abs(f.v)}else if(f.x<cx-m){f.x=cx-m;f.v=Math.abs(f.v)}
    f.fr=(f.fr+dt*(6+Math.abs(f.v)*.15))%N;const k=D*f.s;
    c.globalAlpha=.3+.6*f.z;c.setTransform(f.v>0?k:-k,Math.sin(f.ph)*.1*k,0,k,D*f.x,D*f.y);
    c.drawImage(spr,(f.fr|0)*SW,0,SW,SH,-34,-20,SW,SH)}
  c.globalAlpha=1;c.setTransform(D,0,0,D,0,0)}});
})();

// Khung chung: kích thước, hình dáng bình thủy tinh, đăng ký layer.
window.FB={W:520,H:1180,cx:260,T:40,B:1140,YS:195,YW:335,L:{},dpr:1,count:10};
const K=[[0,158],[.05,150],[.1,185],[.14,205],[.27,222],[.5,238],[.58,240],[.82,207],[.93,170],[.985,140],[1,125]];
// Nửa bề rộng của bình tại độ cao y
FB.hw=y=>{const u=Math.max(0,Math.min(1,(y-FB.T)/(FB.B-FB.T)));let i=1;while(K[i][0]<u)i++;
  const a=K[i-1],b=K[i],t=(u-a[0])/(b[0]-a[0]),s=t*t*(3-2*t);return a[1]+(b[1]-a[1])*s};
// Vẽ đường viền bình (dùng cho mask, clip, viền)
FB.path=c=>{const{cx,T,B,hw}=FB;c.beginPath();c.moveTo(cx-158,T);c.quadraticCurveTo(cx,T-36,cx+158,T);
  for(let y=T;y<=B;y+=10)c.lineTo(cx+hw(y),y);for(let y=B;y>=T;y-=10)c.lineTo(cx-hw(y),y);c.closePath()};
FB.add=(n,o)=>{o.name=n;o.on=true;FB.L[n]=o};

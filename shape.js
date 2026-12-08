// Khung chung: kích thước, hình dáng bình thủy tinh (đường cong trơn), đăng ký layer.
window.FB={W:520,H:1180,cx:260,T:40,B:1140,YS:195,YW:335,L:{},dpr:1,count:10};
// Nửa bề rộng của bình tại độ cao y: hai nửa elip nén, thân phình nhất ở 58% chiều cao
FB.hw=y=>{const u=Math.max(0,Math.min(1,(y-FB.T)/(FB.B-FB.T)));
  if(u<.58){const t=(.58-u)/.58;return 158+82*Math.pow(Math.max(0,1-t*t),.65)}
  const t=(u-.58)/.42;return 125+115*Math.pow(Math.max(0,1-t*t),.6)};
// Đường viền bình, lấy mẫu dày ở hai đầu cho trơn
FB.path=c=>{const{cx,T,B,hw}=FB,n=90,ys=[];
  for(let i=0;i<=n;i++)ys.push(T+(B-T)*(.5-.5*Math.cos(Math.PI*i/n)));
  c.beginPath();c.moveTo(cx-158,T);c.quadraticCurveTo(cx,T-38,cx+158,T);
  for(const y of ys)c.lineTo(cx+hw(y),y);for(let i=n;i>=0;i--)c.lineTo(cx-hw(ys[i]),ys[i]);c.closePath()};
FB.add=(n,o)=>{o.name=n;o.on=true;FB.L[n]=o};

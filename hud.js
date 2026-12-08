// Layer Logo, FPS (mặt đồng hồ) và Needle (kim). Đây là phần tử HTML/SVG, không vẽ trên canvas.
(()=>{const $=i=>document.getElementById(i);
FB.add('Logo',{toggle:on=>{$('logo').hidden=!on}});
FB.add('FPS',{toggle:on=>{$('face').style.display=on?'':'none';$('label').hidden=!on}});
FB.add('Needle',{toggle:on=>{$('needle').style.display=on?'':'none'}});
FB.onFps=f=>{$('fpsn').textContent=Math.round(f);
  $('needle').style.transform=`rotate(${-(60-Math.min(f,60))/60*138}deg)`};
})();

// Layer Audio: tiếng nước ì ào và bọt khí (WebAudio). Trình duyệt chỉ cho phát sau lần chạm đầu tiên.
(()=>{let ac,out,bt=0;
function start(){
  if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);
    const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);let l=0;
    for(let i=0;i<d.length;i++)d[i]=(l=(l+.02*(Math.random()*2-1))/1.02)*3.5;
    const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
    s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=420;g.gain.value=.35;s.connect(f);f.connect(g);g.connect(out);s.start()}
  ac.resume();out.gain.value=.5;if(!bt)bubble()}
function bubble(){bt=setTimeout(bubble,200+Math.random()*900);
  const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime,f=250+Math.random()*700;
  o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*2,t+.09);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.08,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.14);
  o.connect(g);g.connect(out);o.start(t);o.stop(t+.15)}
function stop(){clearTimeout(bt);bt=0;if(out)out.gain.value=0}
FB.add('Audio',{toggle:on=>on?start():stop()});
addEventListener('pointerdown',()=>{if(FB.L.Audio.on&&!(ac&&ac.state==='running'))start()});
})();

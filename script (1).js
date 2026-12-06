// Animasi bintang, warp, dan bintang jatuh
(function(){
var c=document.getElementById('sky'),x=c.getContext('2d'),W,H,stars=[],N=380,
reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,
speed=reduce?0.4:38,base=0.5,mx=0,my=0,sy=window.scrollY,boost=0;
function size(){var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
function mk(s){return{x:(Math.random()-.5)*W*2,y:(Math.random()-.5)*H*2,z:s?Math.random()*W:W,h:Math.random()}}
size();for(var i=0;i<N;i++)stars.push(mk(true));
addEventListener('resize',size);
addEventListener('pointermove',function(e){mx=(e.clientX/W-.5)*2;my=(e.clientY/H-.5)*2});
addEventListener('scroll',function(){var d=Math.abs(scrollY-sy);sy=scrollY;boost=Math.min(boost+d*.12,14)},{passive:true});
addEventListener('pointerdown',function(){if(!reduce)boost=30});
function frame(){
  speed+=(base-speed)*.025; boost*=.93;
  var v=speed+boost;
  x.fillStyle='rgba(5,6,15,'+(v>6?.25:.6)+')';x.fillRect(0,0,W,H);
  var cx=W/2-mx*40,cy=H/2-my*40;
  for(var i=0;i<N;i++){
    var s=stars[i],pz=s.z;s.z-=v;
    if(s.z<=1){stars[i]=mk(false);continue}
    var k=W*.5,sx=cx+s.x/s.z*k,sy2=cy+s.y/s.z*k,px=cx+s.x/pz*k,py=cy+s.y/pz*k;
    if(sx<0||sx>W||sy2<0||sy2>H){stars[i]=mk(false);continue}
    var r=Math.max(.3,(1-s.z/W)*2.2);
    x.strokeStyle=s.h<.15?'#ffb454':s.h<.4?'#4fe3c1':'#e8ecff';
    x.globalAlpha=Math.min(1,.25+(1-s.z/W));x.lineWidth=r;
    x.beginPath();x.moveTo(px,py);x.lineTo(sx,sy2+.01);x.stroke();
  }
  x.globalAlpha=1;requestAnimationFrame(frame)
}
x.fillStyle='#05060f';x.fillRect(0,0,W,H);frame();
if(!reduce){setInterval(function(){
  var e=document.createElement('div');e.className='shoot';
  e.style.left=Math.random()*innerWidth*.7+'px';e.style.top=Math.random()*innerHeight*.4+'px';
  document.body.appendChild(e);setTimeout(function(){e.remove()},1200)},4500)}
})();

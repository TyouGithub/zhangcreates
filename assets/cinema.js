(function(){
  // Live studio clock (JST)
  function updateClock(){
    var el = document.getElementById('studioClock');
    if(!el) return;
    try{
      var fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone:'Asia/Tokyo', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false
      });
      el.textContent = fmt.format(new Date()) + ' JST';
    }catch(e){}
  }
  updateClock();
  setInterval(updateClock, 1000);

  // Subtle ambient cinema light canvas (respects prefers-reduced-motion)
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var c = document.getElementById('cinemaCanvas');
  if(reduced){var hv=document.querySelector('.hv-video');if(hv){try{hv.pause();}catch(e){}}}
  if(!c || reduced) return;
  var ctx = c.getContext('2d');
  if(!ctx) return;
  var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  var mx = 0.5, my = 0.35, tx = 0.5, ty = 0.35, sy = 0;

  function resize(){
    w = window.innerWidth; h = window.innerHeight;
    c.width = Math.floor(w * dpr); c.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize, {passive:true});
  window.addEventListener('mousemove', function(e){
    tx = e.clientX / Math.max(w, 1);
    ty = e.clientY / Math.max(h, 1);
  }, {passive:true});
  window.addEventListener('scroll', function(){
    sy = window.scrollY || 0;
  }, {passive:true});

  var orbs = [
    {x:0.78, y:0.18, r:0.52, c:'rgba(214,61,46,0.095)', vx:0.00018, vy:0.00012},
    {x:0.18, y:0.72, r:0.58, c:'rgba(82,110,168,0.10)', vx:-0.00014, vy:0.00016},
    {x:0.52, y:0.46, r:0.44, c:'rgba(245,244,240,0.045)', vx:0.00011, vy:-0.00013}
  ];

  var t = 0;
  function frame(){
    t += 1;
    mx += (tx - mx) * 0.035;
    my += (ty - my) * 0.035;
    ctx.clearRect(0, 0, w, h);
    var scrollShift = (sy * 0.00018) % 1;
    for(var i = 0; i < orbs.length; i++){
      var o = orbs[i];
      var ox = (o.x + Math.sin(t * o.vx * 18 + i * 2.1) * 0.09 + (mx - 0.5) * 0.06) * w;
      var oy = (o.y + Math.cos(t * o.vy * 18 + i * 1.7) * 0.08 + (my - 0.5) * 0.05 - scrollShift * 0.14) * h;
      var rad = Math.max(w, h) * o.r;
      var g = ctx.createRadialGradient(ox, oy, 0, ox, oy, rad);
      g.addColorStop(0, o.c);
      g.addColorStop(1, 'rgba(4,5,7,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* Geometry is registered to the 512px square window photograph. The canvas
   follows exactly the same centered cover crop at every viewport size. */
function createBlindComparison(scene) {
  const canvas = scene.querySelector('canvas');
  const output = canvas.getContext('2d');
  const layer = document.createElement('canvas');
  const ctx = layer.getContext('2d');
  if (!ctx || !output) return () => {};
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const styles = {
    rollait: {kind:'linen', length:220},
    zebra: {kind:'day-night', length:233},
    izotra: {kind:'metal', length:254},
    classic: {kind:'linen', length:258, wide:true},
    mgs: {kind:'day-night', length:252, wide:true}
  };
  const sash = [[96,144],[281,141]];
  const opening = [[70,373]];
  let mounted = 'rollait', requested = mounted;
  let travel = 1, exchange = null, frame = 0, previous = 0;
  const raiseMs = 960, changeMs = 340, lowerMs = 1180;
  const smooth = t => t*t*(3-2*t);
  const clamp = t => Math.max(0, Math.min(1,t));

  const swatch=document.createElement('canvas');
  swatch.width=128; swatch.height=128;
  const brush=swatch.getContext('2d');
  let seed=841;
  function grain() { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; }
  for(let i=0;i<128;i++) {
    brush.fillStyle='rgba(87,61,36,'+(.03+grain()*.17)+')';
    brush.fillRect(i,0,.7,128);
    brush.fillStyle='rgba(255,249,225,'+(.09+grain()*.2)+')';
    brush.fillRect(0,i,128,.7);
    for(let n=0;n<3;n++) brush.fillRect(grain()*128,i,2+grain()*8,.6);
  }
  const weave=ctx.createPattern(swatch,'repeat');
  function profile(x,y,w,h,stops,radius=1) {
    const tone=ctx.createLinearGradient(0,y,0,y+h);
    for(const [p,c] of stops) tone.addColorStop(p,c);
    ctx.fillStyle=tone;ctx.beginPath();
    ctx.roundRect(x,y,w,h,radius);ctx.fill();
  }
  const enamel=[[0,'#a49a88'],[.11,'#e1dbce'],[.32,'#eee8df'],[.58,'#dcd5c9'],[.89,'#b3a998'],[1,'#897d6d']];
  const metal=[[0,'#817768'],[.14,'#ebe6dc'],[.36,'#d7cfc0'],[.88,'#ada28f'],[1,'#716958']];

  function fabric(x,top,w,h,model) {
    if(h<.2) return;
    ctx.save();ctx.beginPath();ctx.rect(x,top,w,h);ctx.clip();
    ctx.translate(x,top);
    const striped=model.kind==='day-night';
    const cloth=ctx.createLinearGradient(0,0,w,0);
    cloth.addColorStop(0,'#b3a28b');cloth.addColorStop(.045,'#dbccb7');
    cloth.addColorStop(.38,'#efe5d2');cloth.addColorStop(.76,'#e3d6c1');cloth.addColorStop(1,'#c7b9a2');
    function panel(y,length,opacity) {
      ctx.globalAlpha=opacity;ctx.fillStyle=cloth;ctx.fillRect(0,y,w,length);
      ctx.save();ctx.beginPath();ctx.rect(0,y,w,length);ctx.clip();
      ctx.scale(.68,.68);ctx.fillStyle=weave;ctx.fillRect(0,y/.68,w/.68,length/.68);
      ctx.restore();
    }
    if(striped) {
      const repeat=model.wide?31:26;
      const band=repeat*.55;
      // Only the opaque bands carry fabric. Clear pixels show the stationary window.
      for(let y=0; y<h; y+=repeat) panel(y,band,.96);
    } else {
      // The weave follows the weighted hem as the roller pays out.
      ctx.save();ctx.translate(0,h);panel(-h,h,model.wide?.91:.86);ctx.restore();
    }
    ctx.globalAlpha=1;
    const lip=ctx.createLinearGradient(0,0,0,13);
    lip.addColorStop(0,'#54443352');lip.addColorStop(1,'#54443300');
    ctx.fillStyle=lip;ctx.fillRect(0,0,w,13);
    ctx.restore();
  }

  function venetian(x,top,w,length,drop) {
    const count=27, pitch=length/count, stackPitch=.7;
    const foot=count*stackPitch+(length-count*stackPitch)*drop;
    for(let i=count-1;i>=0;i--) {
      const rung=(i+.5)*pitch;
      const packed=foot-(count-i-.5)*stackPitch;
      const center=top+Math.min(rung,packed);
      const angle=.94*smooth(clamp((packed-rung+pitch)/pitch))*smooth(clamp(drop/.9));
      const face=Math.sin(angle)*pitch*1.03;
      const edge=.55+.65*Math.cos(angle);
      const y=center-face*.5;
      ctx.fillStyle='rgba(61,56,45,.15)';
      ctx.fillRect(x+.9,y+face+edge,w,1.05);
      profile(x,y,w,Math.max(.5,face+edge),[
        [0,'#ada99c'],[.16,'#f3f1e7'],[.43,'#e1e1d6'],[.82,'#bcbdb2'],[1,'#878a7e']
      ],.48);
    }
    for(const at of [.16,.84]) {
      ctx.fillStyle='rgba(93,86,67,.66)';ctx.fillRect(x+w*at,top,.65,foot);
      ctx.fillStyle='rgba(241,235,215,.85)';ctx.fillRect(x+w*at+.65,top,.4,foot);
    }
    return foot;
  }

  function installation(key,drop) {
    const model=styles[key], panes=model.wide?opening:sash;
    const top=model.wide?103:123;
    ctx.save();
    for(const [x,w] of panes) {
      let h=model.length*drop;
      const isMetal=model.kind==='metal';
      if(!isMetal && !model.wide) {
        ctx.fillStyle='rgba(170,159,142,.67)';
        for(const at of [x-1,x+w])ctx.fillRect(at,top,1.7,271);
      }
      if(isMetal) h=venetian(x,top,w,model.length,drop);
      else fabric(x,top,w,h,model);
      ctx.save();ctx.shadowColor='rgba(53,42,27,.32)';ctx.shadowBlur=2;ctx.shadowOffsetY=1.5;
      profile(x-.3,top+h-1,w+.6,isMetal?3:4.2,metal,1.1);ctx.restore();
      const depth=isMetal?7:13;
      ctx.save();ctx.shadowColor='rgba(56,44,32,.32)';ctx.shadowBlur=2;ctx.shadowOffsetY=2;
      profile(x-3,top-depth,w+6,depth+1,enamel,2);ctx.restore();
      ctx.fillStyle='#a89d8b';ctx.fillRect(x-3,top-depth+2,1.2,depth-2);
      ctx.fillRect(x+w+1.8,top-depth+2,1.2,depth-2);
    }
    ctx.restore();
  }



  function drawSample(key, drop, opacity) {
    if (opacity <= 0) return;
    const {width,height}=canvas;
    const scale=Math.max(width,height)/512;
    ctx.clearRect(0,0,width,height);
    ctx.setTransform(scale,0,0,scale,(width-512*scale)/2,(height-512*scale)/2);
    installation(key,drop);
    ctx.resetTransform();
    output.globalAlpha=opacity;
    output.drawImage(layer,0,0);
  }

  function paint() {
    output.clearRect(0,0,canvas.width,canvas.height);
    output.save();
    if (exchange) {
      // Only fully raised samples share a frame, while the fitting changes.
      output.globalCompositeOperation='lighter';
      const mix=smooth(exchange.progress);
      drawSample(mounted,0,1-mix);
      drawSample(exchange.next,0,mix);
    } else {
      drawSample(mounted,smooth(travel),1);
    }
    output.restore();
  }

  function tick(now) {
    const dt=Math.max(0,Math.min(now-previous,64));
    previous=now;
    if (exchange) {
      const direction=requested===mounted?-1:1;
      exchange.progress=clamp(exchange.progress+direction*dt/changeMs);
      if (exchange.progress===1) {
        mounted=exchange.next;
        exchange=null;
      } else if (direction<0 && exchange.progress===0) {
        exchange=null;
      }
    } else if (mounted!==requested) {
      travel=Math.max(0,travel-dt/raiseMs);
      if (travel===0) exchange={next:requested,progress:0};
    } else {
      travel=Math.min(1,travel+dt/lowerMs);
    }
    paint();
    frame=(!exchange && mounted===requested && travel===1)?0:requestAnimationFrame(tick);
  }

  function settle() {
    cancelAnimationFrame(frame);
    frame=0;exchange=null;mounted=requested;travel=1;
    paint();
  }

  function resize() {
    const density=Math.min(devicePixelRatio||1,2);
    const width=Math.round(scene.clientWidth*density), height=Math.round(scene.clientHeight*density);
    if(!width || !height || (layer.width===width && layer.height===height && canvas.width===width && canvas.height===height))return;
    for(const surface of [canvas,layer]){surface.width=width;surface.height=height;}
    paint();
  }

  new ResizeObserver(resize).observe(scene);
  resize();
  motion.addEventListener('change',settle);
  return key=>{
    if(key===requested)return;
    requested=key;
    if(motion.matches)settle();
    else if(!frame) {
      previous=performance.now();
      frame=requestAnimationFrame(tick);
    }
  };
}

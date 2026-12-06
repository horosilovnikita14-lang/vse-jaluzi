(() => {
  const hero = document.querySelector('.blind-hero');
  const canvas = hero?.querySelector('canvas');
  const T = window.THREE;
  if (!canvas) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
  // Wait for anchor navigation and scroll restoration before measuring visibility.
  function onFirstView(play) {
    const observe = () => requestAnimationFrame(() => {
      const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .2)) return;
        observer.disconnect();
        if (hero.classList.contains('is-preparing') && !reduced.matches) play();
      }, {threshold: .2});
      observer.observe(hero);
    });
    if (document.readyState === 'complete') observe();
    else window.addEventListener('pageshow', observe, {once:true});
  }
  let renderer;
  try {
    renderer = new T.WebGLRenderer({canvas, alpha: true, antialias: true, powerPreference: 'low-power'});
  } catch {
    // Animate the existing render even on systems without a WebGL context.
    hero.classList.add('blind-fallback', 'is-preparing');
    const settle = () => hero.classList.remove('blind-fallback','is-preparing','is-lowering');
    onFirstView(() => {
      hero.classList.replace('is-preparing','is-lowering');
      setTimeout(settle,3250);
    });
    hero.addEventListener('focusin',settle);
    reduced.addEventListener('change',settle);
    return;
  }

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(24, 1, 1, 850);
  const rig = new T.Group();
  scene.add(rig);
  const sun = new T.DirectionalLight(0xffe1b4, 2.8);
  sun.position.set(45, 99, 56);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 1024);
  sun.shadow.normalBias = .045;
  sun.shadow.bias = -.00012;
  scene.add(sun, new T.HemisphereLight(0xfff1de, 0x746053, 1.65));
  const fill = new T.DirectionalLight(0xd8e8f5, .65);
  fill.position.set(-80, 5, 95);
  scene.add(fill);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.outputColorSpace = T.SRGBColorSpace;

  // A soft, broken patch of window light falls across the right-hand slats.
  const mask = document.createElement('canvas');
  mask.width = mask.height = 256;
  const pen = mask.getContext('2d');
  const beam = pen.createLinearGradient(0, 0, 256, 150);
  beam.addColorStop(0, '#101010');
  beam.addColorStop(.38, '#484848');
  beam.addColorStop(.56, '#ffffff');
  beam.addColorStop(1, '#e3e3e3');
  pen.fillStyle = beam;
  pen.fillRect(0, 0, 256, 256);
  pen.filter = 'blur(4px)';
  pen.fillStyle = '#494949';
  for (let i = 0; i < 57; i++) {
    const x = 138 + 88 * Math.sin(i * 19.47);
    const y = 132 + 126 * Math.cos(i * 6.71);
    pen.beginPath();
    pen.ellipse(x, y, 4 + i % 9, 3 + i % 5, i * .72, 0, Math.PI * 2);
    pen.fill();
  }
  const sunPatch = new T.SpotLight(0xffda9f, 45000, 380, .67, .65, 2);
  sunPatch.map = new T.CanvasTexture(mask);
  scene.add(sunPatch, sunPatch.target);

  const grain = new T.TextureLoader().load(window.blindGrainURL, () => { if (ready) draw(elapsed); });
  grain.colorSpace = T.SRGBColorSpace;
  grain.wrapS = grain.wrapT = T.MirroredRepeatWrapping;
  grain.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const timber = new T.MeshStandardMaterial({color: 0xf2d9be, map: grain, roughness: .48,
    bumpMap: grain, bumpScale: .065});
  const cordMaterial = new T.MeshStandardMaterial({color: 0x947854, roughness: .96});
  const railMaterial = new T.MeshStandardMaterial({map: grain, color: 0xc2a78b, roughness: .6});
  const revealMaterial = new T.MeshStandardMaterial({color: 0xd7c9b9, roughness: .92});
  const box = new T.BoxGeometry();
  const cordShape = new T.CylinderGeometry(1, 1, 1, 7, 1);
  const up = new T.Vector3(0, 1, 0);
  const a = new T.Vector3(), b = new T.Vector3(), direction = new T.Vector3();
  const pose = new T.Object3D();
  const duration = 3250;
  let count, pitch, span, center, top, straps, movingRail, cords;
  let blades = [], surfaces = [];
  let ready = false, elapsed = 0, startTime, frame, lastWidth, lastHeight;
  const smooth = value => {
    const t = Math.max(0, Math.min(1, value));
    return t*t*(3-2*t);
  };

  // Closed oval cross-section with a slight crown and rounded, thin edges.
  function bladeProfile(sample) {
    const vertices=[], uvs=[], indices=[];
    const segments=40;
    for (let k=0; k<=segments; k++) {
      const t = k*2*Math.PI/segments;
      const z = .5*Math.sign(Math.cos(t))*Math.pow(Math.abs(Math.cos(t)), .64);
      const y = .023*Math.sign(Math.sin(t))*Math.pow(Math.abs(Math.sin(t)), .6) + .038*(1-4*z*z);
      for (const x of [-.5,.5]) {
        vertices.push(x,y,z);
        uvs.push((x+.5)*1.45 + sample*.21, sample*.139 + (z+.5)*.135);
      }
      if (k<segments) {
        const n=k*2;
        indices.push(n,n+1,n+3,n,n+3,n+2);
      }
    }
    // Separate cap vertices preserve the long face normals at the rounded tips.
    for (const side of [0,1]) {
      const first=vertices.length/3;
      for (let k=0;k<segments;k++) {
        const p=(2*k+side)*3;
        vertices.push(...vertices.slice(p,p+3));
        uvs.push(vertices[p+2]+.5,vertices[p+1]+.5);
      }
      for(let k=1;k<segments-1;k++) {
        if (side===0) indices.push(first,first+k,first+k+1);
        else indices.push(first,first+k+1,first+k);
      }
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
    geometry.setIndex(indices); geometry.computeVertexNormals();
    return geometry;
  }

  function block(x,y,z,w,h,d,material) {
    const m=new T.Mesh(box,material);
    m.position.set(x,y,z); m.scale.set(w,h,d);
    m.castShadow=m.receiveShadow=true; rig.add(m);
    return m;
  }

  function resize() {
    const w=hero.clientWidth, h=hero.clientHeight;
    if (!w || !h || (w===lastWidth && h===lastHeight)) return;
    lastWidth=w; lastHeight=h;
    rig.clear();
    surfaces.forEach(s=>s.dispose());
    cords?.dispose();
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.position.set(0,0,50/Math.tan(T.MathUtils.degToRad(12)));
    camera.updateProjectionMatrix();
    const worldWidth=100*w/h;
    const narrow=w<650;
    rig.rotation.set(.035,.145,-.028,'YXZ');
    rig.updateMatrixWorld();
    camera.updateMatrixWorld();

    // Size the moving blind to the actual camera frustum at both faces of the slats.
    const bounds = new T.Box3();
    const raycaster = new T.Raycaster();
    const inverseRig = rig.matrixWorld.clone().invert();
    for (const x of [-1, 1]) {
      for (const y of [-1, 1]) {
        raycaster.setFromCamera({x, y}, camera);
        const ray = raycaster.ray.clone().applyMatrix4(inverseRig);
        for (const depth of [-6, 6]) {
          const point = ray.at((depth - ray.origin.z) / ray.direction.z, new T.Vector3());
          bounds.expandByPoint(point);
        }
      }
    }
    const left = bounds.min.x - 1, right = bounds.max.x + 1;
    span=right-left; center=(left+right)/2;
    count=narrow?11:13;
    top=bounds.max.y + .5;
    pitch=(top - bounds.min.y + 1)/count;
    sun.shadow.camera.left=-worldWidth*.72;
    sun.shadow.camera.right=worldWidth*.72;
    sun.shadow.camera.top=95; sun.shadow.camera.bottom=-95;
    sun.shadow.camera.far=290; sun.shadow.camera.updateProjectionMatrix();
    sunPatch.position.set(worldWidth*.43,56,94);
    sunPatch.target.position.set(worldWidth*.20,-8,0);
    block(center,top+1.6,.25,span+.6,4.2,9,railMaterial);
    block(center,bounds.min.y-2,-4,span+1,4,13,revealMaterial);
    movingRail=block(center,top,0,span,1.35,8.5,railMaterial);
    surfaces=Array.from({length:6},(_,i)=>bladeProfile(i));
    blades=Array.from({length:count},(_,i)=>{
      const m=new T.Mesh(surfaces[i%surfaces.length],timber);
      m.scale.set(span,pitch*1.17,pitch*1.17);
      m.position.x=center; m.castShadow=m.receiveShadow=true;
      rig.add(m);
      return m;
    });
    straps=narrow ? [left+.11*span,right-.12*span] : [left+.15*span,center+.19*span,right-.11*span];
    cords=new T.InstancedMesh(cordShape,cordMaterial,straps.length*(count*3+2));
    cords.castShadow=cords.receiveShadow=true; cords.frustumCulled=false;
    cords.instanceMatrix.setUsage(T.DynamicDrawUsage);
    rig.add(cords);
    ready=true;
    draw(elapsed);
  }

  function strand(index, x1,y1,z1, x2,y2,z2, radius) {
    a.set(x1,y1,z1); b.set(x2,y2,z2);
    direction.subVectors(b,a);
    pose.position.addVectors(a,b).multiplyScalar(.5);
    pose.scale.set(radius,Math.max(.001,direction.length()),radius);
    pose.quaternion.setFromUnitVectors(up,direction.normalize());
    pose.updateMatrix();
    cords.setMatrixAt(index,pose.matrix);
  }

  function draw(time) {
    if (!ready) return;
    const feed=smooth((time-80)/2110);
    const stack=pitch*.068;
    const rail=top-count*(stack+(pitch-stack)*feed);
    movingRail.position.y=rail-.65;
    for(let i=0;i<count;i++) {
      const rest=top-(i+.5)*pitch;
      const packed=rail+(count-i-.5)*stack;
      const seated=(rest-packed)/pitch;
      const ripple=Math.max(0,seated);
      const tilt=smooth((time-1060-i*18)/1410);
      const release=smooth(seated+1);
      const blade=blades[i];
      blade.position.y=Math.max(rest,packed);
      blade.rotation.x=release*(.10+.87*tilt + .115*Math.sin(ripple*4.4)*Math.exp(-2*ripple));
    }
    let segment=0;
    for (const x of straps) {
      let prevY=top+1, prevZ=pitch*.59, backY=prevY, backZ=-prevZ;
      for(const blade of blades) {
        const dy=Math.sin(blade.rotation.x)*pitch*.595;
        const dz=Math.cos(blade.rotation.x)*pitch*.595;
        const front=blade.position.y-dy, back=blade.position.y+dy;
        strand(segment++,x,prevY,prevZ,x,front,dz,.125);
        strand(segment++,x,backY,backZ,x,back,-dz,.088);
        strand(segment++,x,front-.18,dz,x,back-.18,-dz,.076);
        prevY=front;prevZ=dz;backY=back;backZ=-dz;
      }
      strand(segment++,x,prevY,prevZ,x,rail-.45,3.8,.125);
      strand(segment++,x,backY,backZ,x,rail-.45,-3.8,.088);
    }
    cords.instanceMatrix.needsUpdate=true;
    hero.style.setProperty('--glazing-shade', (.08+.55*smooth((time-1060)/1450)).toFixed(3));
    renderer.render(scene,camera);
  }

  function finish() {
    cancelAnimationFrame(frame);
    elapsed=duration;draw(elapsed);
    hero.classList.remove('is-lowering','is-preparing');
  }
  function animate(now) {
    elapsed=Math.min(duration,now-startTime);
    draw(elapsed);
    if(elapsed<duration) frame=requestAnimationFrame(animate);
    else finish();
  }
  hero.classList.add('has-blind-model');
  hero.classList.add('is-preparing');
  resize();
  new ResizeObserver(resize).observe(hero);
  onFirstView(() => {
    startTime=performance.now();
    hero.classList.replace('is-preparing','is-lowering');
    frame=requestAnimationFrame(animate);
  });
  hero.addEventListener('focusin',finish);
  reduced.addEventListener('change',finish);
  canvas.addEventListener('webglcontextlost',()=>{
    cancelAnimationFrame(frame);ready=false;
    hero.classList.remove('has-blind-model','is-lowering','is-preparing');
  });
})();

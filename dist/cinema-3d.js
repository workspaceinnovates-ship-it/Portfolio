// Hunt 3.0 — progressive WebGL enhancement. No video textures or model downloads.
const stage=document.querySelector('#hunt-3d');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const saveData=navigator.connection?.saveData;
const lowPower=matchMedia('(max-width: 600px)').matches;
if(stage && !motion.matches && !saveData && !lowPower){
  stage.dataset.renderStatus='initializing';
  const boot=()=>{
  import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js').then(T=>{
    if(motion.matches)return;
    const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor(0x000000,0);
    renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;
    stage.prepend(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
    const scene=new T.Scene(), camera=new T.PerspectiveCamera(39,1,.1,100);
    camera.position.set(0,0,11);
    scene.add(new T.HemisphereLight(0xffffff,0x554035,2.2));
    const key=new T.DirectionalLight(0xffffff,3);key.position.set(4,6,5);scene.add(key);
    const rim=new T.DirectionalLight(0xe8ff59,2.8);rim.position.set(-5,-2,-3);scene.add(rim);
    const rig=new T.Group();scene.add(rig);
    const orange=new T.MeshStandardMaterial({color:0xe8ff59,metalness:.42,roughness:.28});
    const dark=new T.MeshStandardMaterial({color:0x292522,metalness:.55,roughness:.31});
    const ivory=new T.MeshStandardMaterial({color:0xf5f0e8,metalness:.12,roughness:.45});
    const box=new T.BoxGeometry(1,1,1);
    function bar(g,x,y,z,w,h,d,m){const o=new T.Mesh(box,m);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o;}
    const frames=[];
    const urls=['scalebucks-reel-2','sikara-reel-7','dentix-reel-2'];
    const loader=new T.TextureLoader();
    for(let i=0;i<3;i++){
      const g=new T.Group();rig.add(g);frames.push(g);
      const w=1.85,h=3.15,edge=.13;
      bar(g,0,0,-.10,w,h,.15,dark);
      bar(g,0,h/2,0,w+edge,edge,.22,i===1?orange:ivory);
      bar(g,0,-h/2,0,w+edge,edge,.22,i===1?orange:ivory);
      bar(g,-w/2,0,0,edge,h,.22,orange);bar(g,w/2,0,0,edge,h,.22,orange);
      for(let j=0;j<8;j++){bar(g,-w/2,j*.34-1.19,.13,.07,.12,.04,dark);bar(g,w/2,j*.34-1.19,.13,.07,.12,.04,dark);}
      const plane=new T.Mesh(new T.PlaneGeometry(1.64,2.88),new T.MeshBasicMaterial({color:0x67574c}));plane.position.z=.025;g.add(plane);
      loader.load('assets/work/'+urls[i]+'.webp',tex=>{tex.colorSpace=T.SRGBColorSpace;plane.material.map=tex;plane.material.color.set(0xffffff);plane.material.needsUpdate=true;},undefined,()=>{});
    }
    const ring=new T.Mesh(new T.TorusGeometry(3.35,.025,8,96),orange);ring.rotation.set(.35,.4,0);rig.add(ring);
    const ring2=new T.Mesh(new T.TorusGeometry(3.75,.012,8,96),ivory);ring2.rotation.set(-.55,.3,0);rig.add(ring2);
    let px=0,py=0,scroll=0,visible=false,frame=0,disposed=false;
    stage.dataset.renderStatus='initializing';
    const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=Math.max(11, 4.2/(Math.tan(T.MathUtils.degToRad(camera.fov/2))*Math.min(1,camera.aspect))+1.4);camera.updateProjectionMatrix();};
    const ro=new ResizeObserver(resize);ro.observe(stage);resize();
    stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=(e.clientY-r.top)/r.height*2-1;},{passive:true});
    stage.addEventListener('pointerleave',()=>{px=py=0;});
    function tick(ms){frame=0;if(disposed||!visible||document.hidden||motion.matches)return;const t=ms*.001;const r=stage.getBoundingClientRect();scroll=Math.max(-1,Math.min(1,-r.top/Math.max(1,r.height)));
      rig.rotation.y+=(px*.22+scroll*.34-rig.rotation.y)*.045;rig.rotation.x+=(-py*.13-rig.rotation.x)*.045;
      frames.forEach((g,i)=>{const a=i-1;g.position.set(a*2.05,Math.sin(t*.75+i)*.16,-Math.abs(a)*.85+Math.sin(t*.55+i)*.12);g.rotation.y=-a*.35+Math.sin(t*.5+i)*.055;g.rotation.z=a*-.09;});
      ring.rotation.z=t*.08;ring2.rotation.z=-t*.065;camera.position.y+=(scroll*.55-camera.position.y)*.045;camera.lookAt(0,0,0);renderer.render(scene,camera);stage.classList.add('webgl-ready');stage.dataset.renderStatus='rendered';frame=requestAnimationFrame(tick);}
    const start=()=>{if(!frame&&visible&&!document.hidden&&!motion.matches&&!disposed)frame=requestAnimationFrame(tick);};
    const stop=()=>{cancelAnimationFrame(frame);frame=0;};
    const observer=new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)start();else stop();},{rootMargin:'100px'});observer.observe(stage);
    document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
    motion.addEventListener('change',()=>{if(motion.matches){stop();stage.classList.remove('webgl-ready');stage.dataset.renderStatus='fallback';}else start();});
    renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();disposed=true;stop();stage.classList.remove('webgl-ready');stage.dataset.renderStatus='context-lost';});
    renderer.domElement.addEventListener('webglcontextrestored',()=>{disposed=false;resize();start();});
  }).catch(error=>{stage.classList.remove('webgl-ready');stage.dataset.renderStatus='fallback';console.warn('Hunt WebGL fallback:',error);});
  };
  if('IntersectionObserver' in window){const lazy=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){lazy.disconnect();boot();}},{rootMargin:'160px'});lazy.observe(stage);}else boot();
}else if(stage){stage.dataset.renderStatus='fallback';}
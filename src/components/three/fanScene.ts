import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { tokens } from "@/design-tokens";

/**
 * The hero's 3D centrepiece, built entirely in code: a precision-machined
 * ducted fan (the heart of any air handler) with a stream of air particles
 * pulled through it. Air enters at the outside temperature (icy or ember,
 * following the hero's weather) and leaves as calm, 72° "pearl" air.
 *
 * No models, textures or HDRIs are downloaded: geometry is generated, the
 * reflections come from three's procedural RoomEnvironment, and the glow
 * halo is a canvas gradient.
 */

export type FanScene = {
  setPointer: (x: number, y: number) => void;
  /** 0 = hero at rest, 1 = fully scrolled into the fan. */
  setScroll: (p: number) => void;
  /** 0 = coldest outside, 1 = hottest. */
  setWarmth: (w: number) => void;
  dispose: () => void;
};

type Options = {
  reduced: boolean;
  mobile: boolean;
  skipIntro: boolean;
  /** Optional element the fan should sit centred on (used for the phone layout). */
  anchor?: HTMLElement | null;
};

const col = (hex: string) => new THREE.Color(hex);

const PARTICLE_VERT = /* glsl */ `
attribute vec4 aSeed; // x: radius 0..1, y: angle, z: phase, w: size
uniform float uFlow;
uniform float uTime;
uniform float uSize;
uniform float uOpacity;
varying float vMix;
varying float vAlpha;
void main() {
  float t = fract(aSeed.z + uFlow);
  float z = mix(-8.0, 6.0, t);
  // Wide intake that narrows into the duct, then a gentle spread on the way out.
  float rIn = mix(1.5, 4.2, aSeed.x);
  float rDuct = 0.5 + aSeed.x * 0.95;
  float r = mix(rIn, rDuct, smoothstep(-7.0, -0.4, z));
  float outflow = smoothstep(0.4, 6.0, z);
  r = mix(r, rDuct * 1.15 + aSeed.x * 1.1, outflow);
  // The blades impart swirl as the air passes through.
  float ang = aSeed.y + uTime * 0.04 + smoothstep(-0.5, 0.7, z) * 2.4 + outflow * 1.2;
  vec3 p = vec3(cos(ang) * r, sin(ang) * r, z);
  vMix = smoothstep(-0.5, 0.9, z);
  vAlpha = smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.8, 1.0, t)) * (1.0 - outflow * 0.55) * uOpacity;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * aSeed.w * (0.8 + vMix * 0.5) / -mv.z;
}`;

const PARTICLE_FRAG = /* glsl */ `
uniform vec3 uIn;
uniform vec3 uOut;
varying float vMix;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  a *= a;
  vec3 c = mix(uIn, uOut, vMix);
  gl_FragColor = vec4(c * (0.9 + (1.0 - d * 2.0) * 0.35), a * vAlpha);
}`;

const RING_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const RING_FRAG = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform vec3 uA;
uniform vec3 uB;
varying vec2 vUv;
void main() {
  // vUv.x runs around the ring: a cool-to-warm gradient that slowly orbits.
  float k = 0.5 + 0.5 * sin((vUv.x + uTime * 0.05) * 6.2831853);
  vec3 c = mix(uA, uB, k);
  float pulse = 0.75 + 0.25 * sin(vUv.x * 62.83 - uTime * 2.0);
  gl_FragColor = vec4(c * 1.6 * pulse, uOpacity);
}`;

function haloTexture() {
  const s = 256;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grd.addColorStop(0, "rgba(255,255,255,0.9)");
  grd.addColorStop(0.35, "rgba(255,255,255,0.28)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function bladeGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-0.12, 0.36);
  s.quadraticCurveTo(-0.42, 0.95, -0.3, 1.38);
  s.quadraticCurveTo(0.0, 1.5, 0.28, 1.34);
  s.quadraticCurveTo(0.24, 0.8, 0.12, 0.36);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 24,
  });
  g.translate(0, 0, -0.015);
  g.rotateY(0.62); // blade pitch
  g.computeVertexNormals();
  return g;
}

export function createFanScene(canvas: HTMLCanvasElement, opts: Options): FanScene {
  const { reduced, mobile, skipIntro, anchor } = opts;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: !mobile,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const { color } = tokens;
  const ICE = col(color.ice[400]);
  const ICE_DEEP = col(color.ice[600]);
  const EMBER = col(color.ember[500]);
  const PEARL = col(color.pearl).lerp(col(color.ice[200]), 0.45);

  // ---------- The unit ----------
  const root = new THREE.Group(); // layout position
  const unit = new THREE.Group(); // pointer + scroll orientation
  root.add(unit);
  scene.add(root);

  const shellMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b2438,
    metalness: 1,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.1,
    side: THREE.DoubleSide,
  });
  const chromeMat = new THREE.MeshPhysicalMaterial({ color: 0xcfd6e0, metalness: 1, roughness: 0.18, envMapIntensity: 1.1 });
  const bladeMat = new THREE.MeshPhysicalMaterial({
    color: 0x8d97a8,
    metalness: 1,
    roughness: 0.34,
    clearcoat: 0.8,
    clearcoatRoughness: 0.2,
    iridescence: 0.25,
    iridescenceIOR: 1.5,
    envMapIntensity: 0.85,
  });

  const disposables: { dispose: () => void }[] = [shellMat, chromeMat, bladeMat, envTex, pmrem];
  const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  // Duct
  const duct = new THREE.Mesh(track(new THREE.CylinderGeometry(1.56, 1.56, 0.95, 128, 1, true)), shellMat);
  duct.rotation.x = Math.PI / 2;
  unit.add(duct);
  const lipGeo = track(new THREE.TorusGeometry(1.56, 0.1, 32, 160));
  const lipFront = new THREE.Mesh(lipGeo, shellMat);
  lipFront.position.z = 0.47;
  const lipBack = new THREE.Mesh(lipGeo, shellMat);
  lipBack.position.z = -0.47;
  unit.add(lipFront, lipBack);
  // Thin chrome trim lines on the lips
  const trimGeo = track(new THREE.TorusGeometry(1.67, 0.012, 12, 200));
  for (const z of [0.47, -0.47]) {
    const t = new THREE.Mesh(trimGeo, chromeMat);
    t.position.z = z;
    unit.add(t);
  }

  // Rotor: blades + spinner
  const rotor = new THREE.Group();
  const bGeo = track(bladeGeometry());
  const BLADES = 9;
  for (let i = 0; i < BLADES; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.z = (i / BLADES) * Math.PI * 2;
    pivot.add(new THREE.Mesh(bGeo, bladeMat));
    rotor.add(pivot);
  }
  const spinGeo = track(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, -0.36),
        new THREE.Vector2(0.4, -0.36),
        new THREE.Vector2(0.42, -0.1),
        new THREE.Vector2(0.4, 0.12),
        new THREE.Vector2(0.3, 0.34),
        new THREE.Vector2(0.15, 0.46),
        new THREE.Vector2(0.0, 0.5),
      ],
      64,
    ),
  );
  spinGeo.rotateX(Math.PI / 2);
  rotor.add(new THREE.Mesh(spinGeo, chromeMat));
  unit.add(rotor);

  // Front guard: concentric rings + spokes
  const guard = new THREE.Group();
  guard.position.z = 0.66;
  for (const r of [0.62, 0.98, 1.32]) {
    guard.add(new THREE.Mesh(track(new THREE.TorusGeometry(r, 0.011, 8, 160)), chromeMat));
  }
  const spokeGeo = track(new THREE.CylinderGeometry(0.009, 0.009, 0.92, 6));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const s = new THREE.Mesh(spokeGeo, chromeMat);
    s.position.set(Math.cos(a) * 0.98, Math.sin(a) * 0.98, 0);
    s.rotation.z = a - Math.PI / 2;
    guard.add(s);
  }
  guard.add(new THREE.Mesh(track(new THREE.TorusGeometry(0.52, 0.011, 8, 120)), chromeMat));
  unit.add(guard);

  // Glowing status ring just inside the front lip
  const ringMat = track(
    new THREE.ShaderMaterial({
      vertexShader: RING_VERT,
      fragmentShader: RING_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 }, uA: { value: ICE.clone() }, uB: { value: EMBER.clone() } },
    }),
  );
  const ring = new THREE.Mesh(track(new THREE.TorusGeometry(1.45, 0.016, 8, 240)), ringMat);
  ring.position.z = 0.52;
  unit.add(ring);

  // Soft halo behind the unit (a cheap stand-in for bloom)
  const haloTex = track(haloTexture());
  const haloMat = track(
    new THREE.SpriteMaterial({ map: haloTex, color: ICE.clone(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  const halo = new THREE.Sprite(haloMat);
  halo.scale.setScalar(7.5);
  halo.position.z = -1.2;
  unit.add(halo);

  // ---------- Airflow particles ----------
  const COUNT = mobile ? 1600 : 5000;
  const seeds = new Float32Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) {
    seeds[i * 4] = Math.pow(Math.random(), 0.8);
    seeds[i * 4 + 1] = Math.random() * Math.PI * 2;
    seeds[i * 4 + 2] = Math.random();
    seeds[i * 4 + 3] = 0.5 + Math.random() * 1.1;
  }
  const pGeo = track(new THREE.BufferGeometry());
  pGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3));
  pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
  pGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);
  const pMat = track(
    new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uFlow: { value: 0 },
        uTime: { value: 0 },
        uSize: { value: 0 },
        uOpacity: { value: 0 },
        uIn: { value: ICE.clone() },
        uOut: { value: PEARL.clone() },
      },
    }),
  );
  const points = new THREE.Points(pGeo, pMat);
  unit.add(points);

  // ---------- Lights (tinted by the weather outside) ----------
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(3, 4, 6);
  const warmLight = new THREE.PointLight(EMBER, 0, 14, 1.6);
  warmLight.position.set(-3.2, 1.6, -1.5);
  const coolLight = new THREE.PointLight(ICE, 0, 14, 1.6);
  coolLight.position.set(3.2, -1.4, 2.6);
  scene.add(key, warmLight, coolLight);

  // ---------- Layout ----------
  let width = 1;
  let height = 1;
  const base = { x: 0, y: 0, s: 1 };
  let portrait = false;
  const layout = () => {
    const parent = canvas.parentElement!;
    width = parent.clientWidth || 1;
    height = parent.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 9;
    const halfW = halfH * camera.aspect;
    camera.clearViewOffset();
    portrait = false;
    if (camera.aspect >= 1.05) {
      // Desktop: to the right of the headline, above the readout card.
      base.s = Math.min(0.82, (halfH * 0.5) / 1.7);
      base.x = halfW * 0.56;
      base.y = halfH * 0.2;
    } else {
      portrait = true;
      const slot = anchor && anchor.offsetHeight > 0 ? anchor.getBoundingClientRect() : null;
      const host = parent.getBoundingClientRect();
      if (slot) {
        // Keep the camera square-on to the fan (no edge distortion) and shift
        // the projection so the fan lands centred in its slot.
        const cx = slot.left - host.left + slot.width / 2;
        const cy = slot.top - host.top + slot.height / 2;
        const unitsPerPx = (halfH * 2) / height;
        base.x = base.y = 0;
        base.s = (Math.min(slot.width * 0.82, slot.height) * 0.44 * unitsPerPx) / 1.7;
        camera.setViewOffset(width, height, width / 2 - cx, height / 2 - cy, width, height);
      } else {
        base.s = Math.min(0.95, (halfW * 0.8) / 1.7);
        base.x = halfW * 0.55;
        base.y = -halfH * 0.68;
      }
    }
    pMat.uniforms.uSize.value = (mobile ? 22 : 24) * renderer.getPixelRatio() * (portrait ? 0.9 : height / 900);
  };
  layout();
  const ro = new ResizeObserver(layout);
  ro.observe(canvas.parentElement!);
  if (anchor) ro.observe(anchor);

  // ---------- State ----------
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let scrollP = 0;
  let scrollS = 0;
  let warmth = 0.5;
  let rotorAngle = 0;
  let flow = 0;
  const introDelay = skipIntro ? 0.1 : 1.05;
  const introLen = 2.6;
  const tmp = new THREE.Color();

  const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  const smooth = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * (3 - 2 * x);
  };

  const update = (time: number, dt: number) => {
    const intro = reduced ? 1 : easeOut((time - introDelay) / introLen);
    pointer.sx += (pointer.x - pointer.sx) * Math.min(1, dt * 3);
    pointer.sy += (pointer.y - pointer.sy) * Math.min(1, dt * 3);
    scrollS += (scrollP - scrollS) * Math.min(1, dt * 6);
    const sp = smooth(scrollS);

    // Spin up like a motor starting, then faster as you scroll into it.
    const rpm = intro * (1.4 + sp * 5.5);
    rotorAngle -= rpm * dt;
    rotor.rotation.z = rotorAngle;
    flow += dt * (0.05 + intro * 0.07 + sp * 0.22);

    // Orientation: three-quarter view at rest, face-on as you scroll in.
    const idle = reduced ? 0 : Math.sin(time * 0.35) * 0.04;
    unit.rotation.y = THREE.MathUtils.lerp(-0.62, -0.06, sp) + pointer.sx * 0.22 + idle - (1 - intro) * 0.5;
    unit.rotation.x = THREE.MathUtils.lerp(0.14, 0.02, sp) + pointer.sy * 0.14 + idle * 0.5;
    unit.rotation.z = (1 - intro) * 0.25;
    const s = base.s * (0.86 + 0.14 * intro);
    root.scale.setScalar(s);
    if (portrait) {
      // Phones: the fan stays in its slot and spins up / turns face-on as you scroll.
      root.position.set(base.x, base.y - (1 - intro) * 0.3, 0);
      camera.position.set(base.x, base.y, THREE.MathUtils.lerp(9, 7.4, sp));
      camera.lookAt(base.x, base.y, 0);
    } else {
      root.position.set(THREE.MathUtils.lerp(base.x, 0, sp), THREE.MathUtils.lerp(base.y, 0, sp) - (1 - intro) * 0.4, 0);
      // Fly the camera into the fan.
      camera.position.set(0, 0, THREE.MathUtils.lerp(9, 3.1, Math.pow(sp, 1.3)));
      camera.lookAt(root.position.x * 0.3, root.position.y * 0.3, 0);
    }

    // Weather colours
    tmp.copy(ICE).lerp(EMBER, warmth);
    pMat.uniforms.uIn.value.copy(tmp);
    // Conditioned air leaves near 72°: pearl, nudged the opposite way from outside.
    pMat.uniforms.uOut.value.copy(PEARL).lerp(warmth > 0.5 ? ICE : EMBER, Math.abs(warmth - 0.5) * 1.3);
    pMat.uniforms.uTime.value = time;
    pMat.uniforms.uFlow.value = flow;
    pMat.uniforms.uOpacity.value = intro * (portrait ? 0.6 : 0.8);
    ringMat.uniforms.uTime.value = time;
    ringMat.uniforms.uOpacity.value = reduced ? 1 : smooth((time - introDelay - 0.6) / 1.2);
    haloMat.color.copy(ICE_DEEP).lerp(EMBER, warmth * 0.85);
    haloMat.opacity = 0.34 * intro;
    warmLight.intensity = (4 + 22 * warmth) * intro;
    coolLight.intensity = (4 + 22 * (1 - warmth)) * intro;
  };

  // ---------- Loop ----------
  let raf = 0;
  let visible = true;
  const start = performance.now();
  let prev = start;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) {
      prev = now;
      return;
    }
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    update((now - start) / 1000, dt);
    renderer.render(scene, camera);
  };

  if (reduced) {
    // One still, finished frame. No loop.
    update(12, 0);
    pointer.sx = pointer.sy = 0;
    renderer.render(scene, camera);
  } else {
    raf = requestAnimationFrame(frame);
  }

  return {
    setPointer: (x, y) => {
      pointer.x = x;
      pointer.y = y;
    },
    setScroll: (p) => {
      scrollP = Math.min(1, Math.max(0, p));
    },
    setWarmth: (w) => {
      warmth = w;
      if (reduced) {
        update(12, 0);
        renderer.render(scene, camera);
      }
    },
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}

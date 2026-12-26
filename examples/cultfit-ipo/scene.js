import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const q = new URLSearchParams(location.search);
const W = 1080, H = 1920, FPS = 30, TOTAL = 28.5, SS = +(q.get('ss') || 1.5), SUB = +(q.get('sub') || 6);
const RW = Math.round(W * SS), RH = Math.round(H * SS);
const W_OLD = [0, 3.6, 7.8, 12.6, 17.2, 21.4, 25.2, 28.5], W_NEW = [0, 6.4, 11.6, 18.3, 23.4, 27.9, 31.8, 36.9];
const cl = x => Math.max(0, Math.min(1, x));
const ease = p => 1 - Math.pow(1 - p, 3);
const smooth = x => { x = cl(x); return x * x * (3 - 2 * x); };
function warp(tv) {
  for (let i = 0; i < W_NEW.length - 1; i++) {
    if (tv <= W_NEW[i + 1] || i === W_NEW.length - 2) {
      const k = (tv - W_NEW[i]) / (W_NEW[i + 1] - W_NEW[i]);
      return W_OLD[i] + k * (W_OLD[i + 1] - W_OLD[i]);
    }
  }
}
const B = (x, y, z) => new THREE.Vector3(x, z, -y);   // Blender (z-up) -> three (y-up)
let seed = 7;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// ---------- renderer ----------
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(RW, RH, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const HORIZON = new THREE.Color(0x0d2231);
scene.background = new THREE.Color(0x04070c);
scene.fog = new THREE.Fog(HORIZON, 11, 38);
{ // cyclorama: a glow at the horizon fading to dark overhead
  const c = document.createElement('canvas'); c.width = 4; c.height = 512; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 512, 0, 0);
  gr.addColorStop(0, '#0d2231'); gr.addColorStop(0.10, '#10283a'); gr.addColorStop(0.28, '#0a1826'); gr.addColorStop(0.6, '#050a12'); gr.addColorStop(1, '#03060b');
  g.fillStyle = gr; g.fillRect(0, 0, 4, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const cyc = new THREE.Mesh(new THREE.CylinderGeometry(70, 70, 34, 64, 1, true), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false }));
  cyc.position.set(14, 17, 0); scene.add(cyc);
}

// studio environment: softboxes that show up as reflections in chrome and rubber
{
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x020203);
  const panel = (w, h, col, k, pos, look = [0, 0, 0]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide, toneMapped: false }));
    m.position.set(...pos); m.lookAt(...look); env.add(m);
  };
  panel(7, 5, 0xffffff, 7, [0, 7, 1]);                 // big top softbox
  panel(1.2, 7, 0xbfe9ff, 11, [-7, 2.5, -1]);          // cool strip, left
  panel(1.2, 7, 0xffd2a6, 11, [7, 2.5, -2]);           // warm strip, right
  panel(9, 1.2, 0xffffff, 5, [0, 1.6, -8]);            // low back strip for rim highlights
  panel(5, 2.5, 0xffffff, 1.6, [0, 2, 8]);             // soft front fill
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(env, 0.025).texture;
  scene.environmentIntensity = 0.75;
}

const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 160);
camera.setViewOffset(W, H, 0, -Math.round(0.15 * H), W, H);

// ---------- materials ----------
const phys = o => new THREE.MeshPhysicalMaterial(o);
function knurl() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  g.fillStyle = '#8080ff'; g.fillRect(0, 0, 64, 64);
  for (let i = -64; i < 128; i += 8) { g.strokeStyle = '#b060ff'; g.lineWidth = 2; g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 64, 64); g.stroke(); g.strokeStyle = '#50a0ff'; g.beginPath(); g.moveTo(i + 64, 0); g.lineTo(i, 64); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 90); return t;
}
const rubber = c => phys({ color: c, roughness: 0.46, metalness: 0, clearcoat: 0.45, clearcoatRoughness: 0.38 });
const M = {
  chrome: phys({ color: 0xffffff, metalness: 1, roughness: 0.1 }),
  steel: phys({ color: 0xd9dde2, metalness: 1, roughness: 0.3 }),
  knurl: phys({ color: 0xd9dde2, metalness: 1, roughness: 0.36, normalMap: knurl(), normalScale: new THREE.Vector2(0.9, 0.9) }),
  dark: phys({ color: 0x14161b, metalness: 0.85, roughness: 0.34 }),
  black: phys({ color: 0x08090c, roughness: 0.55, clearcoat: 0.3, clearcoatRoughness: 0.45 }),
  green: rubber(0x06b85a), red: rubber(0xe02a1c), blue: rubber(0x1447e0), yellow: rubber(0xf6b60a),
  head: phys({ color: 0x353a45, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
  gold: phys({ color: 0xffb030, metalness: 1, roughness: 0.22, emissive: 0xff7a00, emissiveIntensity: 0.18 }),
  wood: phys({ color: 0x1c130c, roughness: 0.68, clearcoat: 0.15, clearcoatRoughness: 0.6 }),
  rail: phys({ color: 0x3a3e46, metalness: 0.7, roughness: 0.5 }),
};

const world = new THREE.Group(); scene.add(world);
const shadow = m => { m.castShadow = m.receiveShadow = true; return m; };
function add(geo, mat, pos) { const m = shadow(new THREE.Mesh(geo, mat)); if (pos) m.position.copy(pos); world.add(m); return m; }
const alongX = g => { g.rotateZ(Math.PI / 2); return g; };

// ---------- plate: moulded bumper plate with rim lettering ----------
const PT = 0.06;
const half = [[0.050, 0.026], [0.084, 0.026], [0.090, 0.019], [0.112, 0.019], [0.118, 0.0255], [0.198, 0.0255], [0.204, 0.021], [0.208, 0.021],
  [0.213, 0.030], [0.2175, 0.030], [0.2215, 0.0285], [0.2242, 0.0255], [0.225, 0.0215]];
const prof = [...half.map(([r, y]) => new THREE.Vector2(r, -y)), ...half.slice().reverse().map(([r, y]) => new THREE.Vector2(r, y))];
const plateBody = new THREE.LatheGeometry(prof, 96);
const hubProf = [[0.024, -0.031], [0.047, -0.031], [0.051, -0.027], [0.051, 0.027], [0.047, 0.031], [0.024, 0.031]].map(p => new THREE.Vector2(...p));
const plateGeo = mergeGeometries([plateBody, new THREE.LatheGeometry(hubProf, 48)], true);
function rimText(text) {
  const c = document.createElement('canvas'); c.width = 4096; c.height = 128; const g = c.getContext('2d');
  g.font = '800 92px "Avenir Next Condensed", "DIN Condensed", "Arial Narrow", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(255,255,255,0.92)';
  for (let i = 0; i < 4; i++) { g.fillText(text, 512 + i * 1024, 70); g.fillRect(i * 1024 - 60, 60, 120, 9); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.wrapS = THREE.RepeatWrapping; return t;
}
const rimGeo = new THREE.CylinderGeometry(0.2254, 0.2254, 0.036, 96, 1, true);
const rimMat = new THREE.MeshStandardMaterial({ map: rimText('₹100 CR'), transparent: true, roughness: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
function faceText(text, n) {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d');
  g.translate(512, 512); g.fillStyle = 'rgba(255,255,255,0.93)'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '800 124px -apple-system, "Helvetica Neue", sans-serif';
  const R = 512 * 0.158 / 0.2, full = (text + '  ').repeat(n);
  const widths = [...full].map(ch => g.measureText(ch).width * 1.04), total = widths.reduce((a, b) => a + b, 0);
  let a = -Math.PI / 2;
  [...full].forEach((ch, i) => { const da = widths[i] / total * Math.PI * 2; g.save(); g.rotate(a + da / 2 + Math.PI / 2); g.fillText(ch, 0, -R); g.restore(); a += da; });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}
const faceGeo = new THREE.RingGeometry(0.119, 0.2, 96, 1);
const faceMat = txt => new THREE.MeshStandardMaterial({ map: txt, transparent: true, roughness: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
const FACE = { stack: faceMat(faceText('₹100 CR', 3)), bar: faceMat(faceText('FRESH ISSUE', 2)), c75: faceMat(faceText('₹75 CR', 3)) };
function plate(key, lettered, face) {
  const m = shadow(new THREE.Mesh(plateGeo, [M[key], M.chrome]));
  if (lettered) { const r = new THREE.Mesh(rimGeo, rimMat); r.rotation.y = rnd() * 6.28; m.add(r); }
  if (face) for (const s of [1, -1]) { const f = new THREE.Mesh(faceGeo, FACE[face]); f.rotation.x = -s * Math.PI / 2; f.rotation.z = rnd() * 6.28; f.position.y = s * 0.0262; m.add(f); }
  world.add(m); return m;
}

// ---------- station A: barbell on a lifting platform ----------
const BZ = 0.225;
{
  add(alongX(new THREE.CylinderGeometry(0.0145, 0.0145, 1.31, 32)), M.knurl, B(0, 0, BZ));
  for (const s of [1, -1]) {
    add(alongX(new THREE.CylinderGeometry(0.042, 0.042, 0.035, 48)), M.steel, B(s * 0.6625, 0, BZ));
    add(alongX(new THREE.CylinderGeometry(0.0248, 0.0248, 0.43, 48)), M.chrome, B(s * 0.895, 0, BZ));
    add(alongX(new THREE.CylinderGeometry(0.027, 0.027, 0.012, 48)), M.steel, B(s * 1.104, 0, BZ));
    const p0 = plate('black', false, 'stack'); p0.rotation.z = Math.PI / 2; p0.position.copy(B(s * 0.712, 0, BZ));
  }
}
// the raise, loaded the way a lifter loads a bar: one ₹100 Cr pair is on, three more go on, then ₹75 Cr change plates = ₹950 Cr
const LOADSEQ = [
  { key: 'blue', face: 'stack', v: 100, t0: 3.95 }, { key: 'blue', face: 'stack', v: 100, t0: 4.20 },
  { key: 'blue', face: 'stack', v: 100, t0: 4.45 }, { key: 'yellow', face: 'c75', v: 75, t0: 4.72, small: true },
];
const LOAD = [], SLIDE = 0.5;
LOADSEQ.forEach((p, i) => {
  for (const s of [1, -1]) {
    const o = plate(p.key, false, p.face); o.rotation.z = Math.PI / 2;
    let rest = 0.712 + (i + 1) * 0.0635;
    if (p.small) { o.scale.set(0.74, 0.75, 0.74); rest = 0.712 + i * 0.0635 + 0.03 + 0.0035 + 0.0225; }
    LOAD.push({ o, s, rest, t0: p.t0 });
  }
});
const raised = t => 200 + LOADSEQ.filter(p => t >= p.t0 + SLIDE).reduce((a, p) => a + 2 * p.v, 0);

// ---------- stations B and C: plate stacks on chrome pegs ----------
const baseProf = [[0, 0], [0.262, 0], [0.27, 0.006], [0.27, 0.016], [0.262, 0.022], [0.06, 0.026], [0, 0.026]].map(p => new THREE.Vector2(...p));
function stacks(cx, counts, key, t0, gap) {
  const out = [];
  counts.forEach((n, s) => {
    const x = cx + (s - 1) * 0.62;
    add(new THREE.LatheGeometry(baseProf, 64), new THREE.MeshStandardMaterial({ color: 0x101113, roughness: 0.9, metalness: 0, envMapIntensity: 0.15 }), B(x, 0, 0));
    add(new THREE.CapsuleGeometry(0.021, 1.22, 8, 24), M.chrome, B(x, 0, 0.64));
    for (let i = 0; i < n; i++) out.push({ o: plate(key, true, i >= n - 2 ? 'stack' : null), x, rest: 0.027 + PT / 2 + i * (PT + 0.005), t0: t0 + s * gap + i * 0.06, s, i });
  });
  return out;
}
const REV = stacks(9.0, [9, 12, 17], 'green', 8.9, 0.85);
// losses: one peg loaded with FY24's loss, then deloaded to FY25 and FY26 (top plates slide up the peg and fly off)
const LX4 = 16.0;
add(new THREE.LatheGeometry(baseProf, 64), new THREE.MeshStandardMaterial({ color: 0x101113, roughness: 0.9, metalness: 0, envMapIntensity: 0.15 }), B(LX4, 0, 0));
add(new THREE.CapsuleGeometry(0.021, 1.22, 8, 24), M.chrome, B(LX4, 0, 0.64));
const LOSS = [];
for (let i = 0; i < 9; i++) LOSS.push({ o: plate('red', true, 'stack'), x: LX4, rest: 0.027 + PT / 2 + i * (PT + 0.005), t0: 13.15 + i * 0.06, s: 1, i,
  off: i >= 5 ? 14.05 + (8 - i) * 0.08 : i >= 3 ? 14.72 + (4 - i) * 0.09 : 99, dir: i % 2 ? -1 : 1 });
const STEP = PT + 0.005;

// ---------- station D: 708 centres as dumbbell racks: seven full racks of 100, and 8 on a new eighth rack in front ----------
function hexHead(x) {
  const g = new THREE.LatheGeometry([[0, -0.031], [0.037, -0.031], [0.045, -0.023], [0.045, 0.023], [0.037, 0.031], [0, 0.031]].map(p => new THREE.Vector2(...p)), 6).toNonIndexed();
  g.computeVertexNormals(); g.rotateZ(Math.PI / 2); g.rotateX(Math.PI / 6); g.translate(x, 0, 0); return g;
}
const grip = alongX(new THREE.CylinderGeometry(0.0125, 0.0125, 0.1, 16)).toNonIndexed();
const dbGeo = mergeGeometries([mergeGeometries([hexHead(-0.078), hexHead(0.078)]), grip], true);
const GX = 27.0, SLOT = 0.15, SLOTS = 20, TIERS = 5, TIER_Y = 0.12, TIER_Z = 0.2, TIER_Z0 = 0.2;
const rackY = j => 0.35 + (j - 1) * 1.5;   // j = 0 is the new rack in front, 1 to 7 are the full ones
const slotPos = (j, i, s) => B(GX + (s - (SLOTS - 1) / 2) * SLOT, rackY(j) + i * TIER_Y, TIER_Z0 + i * TIER_Z + 0.045);
function dumbbells(n, mat) { const im = shadow(new THREE.InstancedMesh(dbGeo, [mat, M.chrome], n)); im.frustumCulled = false; world.add(im); return im; }
const gridMesh = dumbbells(708, M.head), newMesh = dumbbells(40, M.gold);
const GRID = [], NEW = [];
seed = 7;
for (let j = 1; j <= 7; j++) for (let i = 0; i < TIERS; i++) for (let s = 0; s < SLOTS; s++)
  GRID.push({ pos: slotPos(j, i, s), rot: Math.PI / 2 + (rnd() - 0.5) * 0.06, t0: 17.40 + (j - 1) * 0.12 + i * 0.02 + s * 0.004 });
for (let s = 0; s < 8; s++) GRID.push({ pos: slotPos(0, 0, s), rot: Math.PI / 2 + (rnd() - 0.5) * 0.06, t0: 18.28 + s * 0.03 });
for (let n = 0; n < 40; n++) { const k = n + 8; NEW.push({ pos: slotPos(0, Math.floor(k / SLOTS), k % SLOTS), rot: Math.PI / 2 + (rnd() - 0.5) * 0.06, t0: 21.75 + n * 0.035 }); }

// ---------- opening: the mark on the floor, and a hero dumbbell that lands on it ----------
const LX = -9;
const markMat = new THREE.MeshBasicMaterial({ color: 0xb4b8bc, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, toneMapped: false });
const mark = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3), markMat);
mark.rotation.x = -Math.PI / 2; mark.position.copy(B(LX, 0, 0.004)); scene.add(mark);
function textMark() {   // stand-in: the name in plain type, not the company's logo
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const g = c.getContext('2d');
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '800 430px -apple-system, "Helvetica Neue", sans-serif'; g.fillText('cult.fit', 1024, 500);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}
const markReady = new Promise(res => {
  new THREE.TextureLoader().load('assets/logo.png', t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; mark.scale.y = (t.image.height / t.image.width) * 2; markMat.map = t; markMat.blending = THREE.AdditiveBlending; markMat.color.set(0xd8d8d8); markMat.needsUpdate = true; res(); },
    undefined, () => { markMat.map = textMark(); res(); });
});
const hero = shadow(new THREE.Mesh(dbGeo, [M.head, M.chrome])); hero.scale.setScalar(3.4); world.add(hero);
const HERO_T0 = 0.85, HERO_FALL = 0.3, HERO_Y = 0.045 * 3.4;

// ---------- floor: blurred mirror underneath a lit, slightly see-through surface ----------
const mirror = new Reflector(new THREE.PlaneGeometry(300, 300), {
  textureWidth: Math.round(RW / 2), textureHeight: Math.round(RH / 2), clipBias: 0.003,
  shader: {
    name: 'BlurMirror',
    uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
    vertexShader: 'uniform mat4 textureMatrix; varying vec4 vUv; void main(){ vUv = textureMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; varying vec4 vUv;
      void main(){ vec3 a = vec3(0.0); float ws = 0.0;
        for (int i = -6; i <= 6; i++) for (int j = -6; j <= 6; j++) { vec2 o = vec2(float(i), float(j)); float w = exp(-dot(o, o) / 26.0);
          a += texture2DProj(tDiffuse, vUv + vec4(o * 0.0013 * vUv.w, 0.0, 0.0)).rgb * w; ws += w; }
        gl_FragColor = vec4(a / ws, 1.0); }`,
  },
});
mirror.rotation.x = -Math.PI / 2; mirror.position.y = -0.001; scene.add(mirror);
const ft = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '140,160,190'},${0.05 + rnd() * 0.12})`; g.fillRect(rnd() * 512, rnd() * 512, 1 + rnd() * 2, 1 + rnd() * 2); }
  g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = 3; g.strokeRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(300, 300); t.anisotropy = 16; t.colorSpace = THREE.SRGBColorSpace; return t; })();
const floor = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), phys({ map: ft, color: 0x0c0e13, roughness: 0.62, metalness: 0, transparent: true, opacity: 0.7, envMapIntensity: 0.3, specularIntensity: 0.35 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

// ---------- the room: out-of-focus equipment and practical lights behind the subject ----------
const PCOL = ['green', 'red', 'blue', 'yellow', 'black', 'black'];
const boxAt = (w, h, d, mat, bx, by, bz) => add(new THREE.BoxGeometry(w, h, d), mat, B(bx, by, bz + h / 2));
function sidePlate(key, bx, by, bz) { const p = shadow(new THREE.Mesh(plateGeo, [M[key], M.chrome])); p.rotation.z = Math.PI / 2; p.position.copy(B(bx, by, bz)); world.add(p); }
function plateTree(x, y) {
  boxAt(0.09, 1.25, 0.09, M.dark, x, y, 0); boxAt(0.6, 0.04, 0.6, M.dark, x, y, 0);
  for (const hz of [0.34, 0.74, 1.12]) for (const s of [1, -1]) { const n = 1 + Math.floor(rnd() * 3), key = PCOL[Math.floor(rnd() * 6)]; for (let i = 0; i < n; i++) sidePlate(key, x + s * (0.09 + i * 0.066), y, hz); }
}
function rack(x, y) {
  for (const s of [1, -1]) { boxAt(0.08, 2.35, 0.08, M.dark, x + s * 0.62, y, 0); boxAt(0.08, 0.06, 1.1, M.dark, x + s * 0.62, y, 0); }
  boxAt(1.32, 0.08, 0.08, M.dark, x, y, 2.3);
  add(alongX(new THREE.CylinderGeometry(0.015, 0.015, 2.2, 16)), M.chrome, B(x, y - 0.1, 1.42));
  for (const s of [1, -1]) { const n = 1 + Math.floor(rnd() * 3); for (let i = 0; i < n; i++) sidePlate(PCOL[Math.floor(rnd() * 4)], x + s * (0.74 + i * 0.066), y - 0.1, 1.42); }
}
const glow = (hex, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
const WARM = glow(0xffb469, 5), COOL = glow(0x8fdcff, 4.5), TUBE = glow(0xdff1ff, 3.2);
for (let i = 0; i < 46; i++) {
  const x = -9 + rnd() * 44, y = 3.6 + rnd() * 8.5;
  if (x > 22.6 && x < 31.4 && y < 12.2) continue;
  (rnd() < 0.55 ? plateTree : rack)(x, y);
}
for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) (i % 2 ? rack : plateTree)(27 + sx * (4.4 + rnd() * 0.8), -0.5 + i * 2.3);
for (let i = 0; i < 9; i++) rack(21 + i * 1.6, 12.6 + rnd() * 1.2);
for (let i = 0; i < 120; i++) add(new THREE.SphereGeometry(0.035 + rnd() * 0.03, 10, 8), rnd() < 0.6 ? WARM : COOL, B(-10 + rnd() * 48, 5 + rnd() * 14, 2.4 + rnd() * 2.2)).castShadow = false;
for (let i = 0; i < 16; i++) add(new THREE.BoxGeometry(2.6, 0.035, 0.05), TUBE, B(-8 + i * 2.9 + rnd(), 6 + (i % 3) * 3.2, 3.5)).castShadow = false;

// ---------- rack frames: stepped tiers on two rails, slanted side bars ----------
function rackFrame(j) {
  const y0 = rackY(j), L = SLOTS * SLOT + 0.16, dy = (TIERS - 1) * TIER_Y, dz = (TIERS - 1) * TIER_Z;
  for (let i = 0; i < TIERS; i++) for (const o of [-0.075, 0.075]) boxAt(L, 0.02, 0.022, M.rail, GX, y0 + i * TIER_Y + o, TIER_Z0 + i * TIER_Z - 0.02);
  for (const s of [-1, 1]) {
    const x = GX + s * (L / 2 + 0.02);
    boxAt(0.04, TIER_Z0, 0.04, M.dark, x, y0 - 0.09, 0);
    boxAt(0.04, TIER_Z0 + dz, 0.04, M.dark, x, y0 + dy + 0.09, 0);
    boxAt(0.04, 0.04, dy + 0.22, M.dark, x, y0 + dy / 2, 0);
    const bar = add(new THREE.BoxGeometry(0.035, Math.hypot(dy + 0.18, dz), 0.035), M.dark, B(x, y0 + dy / 2, TIER_Z0 + dz / 2 - 0.02));
    bar.rotation.x = -Math.atan2(dy + 0.18, dz);
  }
}
for (let j = 0; j <= 7; j++) rackFrame(j);

// ---------- the gym clock: a dot-matrix LED board that carries each beat's number ----------
const BCOLS = 200, BROWS = 72, BPITCH = 12;
const bsrc = document.createElement('canvas'); bsrc.width = BCOLS; bsrc.height = BROWS;
const bsg = bsrc.getContext('2d', { willReadFrequently: true });
const bcan = document.createElement('canvas'); bcan.width = BCOLS * BPITCH; bcan.height = BROWS * BPITCH;
const bcg = bcan.getContext('2d');
const boardTex = new THREE.CanvasTexture(bcan); boardTex.colorSpace = THREE.SRGBColorSpace; boardTex.anisotropy = 16;
const BFONT = '"Avenir Next Condensed", "DIN Condensed", "Arial Narrow", sans-serif';
let boardKey = '', frameT = 0;
function fitFont(text, weight, px, maxW) { let s = px; do { bsg.font = `${weight} ${s}px ${BFONT}`; s -= 1; } while (bsg.measureText(text).width > maxW && s > 6); }
function drawBoard(label, value, hex, lit) {
  const key = [label, value, hex, lit].join('|'); if (key === boardKey) return; boardKey = key;
  bsg.clearRect(0, 0, BCOLS, BROWS); bsg.fillStyle = '#fff'; bsg.textAlign = 'center'; bsg.textBaseline = 'alphabetic';
  fitFont(label, 700, 14, BCOLS - 20); bsg.fillText(label, BCOLS / 2, 16);
  fitFont(value, 800, 54, BCOLS - 16); bsg.fillText(value, BCOLS / 2, 64);
  const px = bsg.getImageData(0, 0, BCOLS, BROWS).data, on = new THREE.Color(hex).getStyle(), r = BPITCH * 0.38;
  bcg.fillStyle = '#030405'; bcg.fillRect(0, 0, bcan.width, bcan.height);
  for (let y = 0; y < BROWS; y++) for (let x = 0; x < BCOLS; x++) {
    bcg.fillStyle = lit && px[(y * BCOLS + x) * 4 + 3] > 107 ? on : '#14171b';
    bcg.beginPath(); bcg.arc((x + 0.5) * BPITCH, (y + 0.5) * BPITCH, r, 0, 6.2832); bcg.fill();
  }
  boardTex.needsUpdate = true;
}
const board = new THREE.Group(); scene.add(board);
{
  const housing = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.43, 0.07), M.black); housing.position.z = -0.04; board.add(housing);
  const sm = new THREE.MeshBasicMaterial({ map: boardTex, fog: false }); sm.color.multiplyScalar(1.6);
  board.add(new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.36), sm));
  for (const s of [-1, 1]) { const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 8, 6), M.dark); cab.position.set(s * 0.44, 4.2, -0.04); board.add(cab); }
  board.traverse(o => o.layers.set(1)); camera.layers.enable(1);   // the mirror floor renders layer 0 only, so the board leaves no upside-down number in it
}
const GREEN = 0x4dffa0, RED = 0xff6b5c, AMBER = 0xffbe55;
const landed = t => GRID.filter(d => t - d.t0 >= 0.15).length;
// [where it hangs (Blender x, y, z), which way it faces (camera azimuth), size, two lines, colour]
function boardState(t) {
  if (t < 3.6) return null;
  if (t < 7.8) return { at: [0, 0, 1.18], az: -36, sc: 1.35, label: 'FRESH ISSUE · UP TO', value: `₹${raised(t)} Cr`, col: GREEN };
  if (t < 12.6) return { at: [9.0, 0, 1.85], az: 26, sc: 1.25, label: 'REVENUE · IN A YEAR', value: '+42%', col: GREEN, lit: t >= 11.95 };   // lights as the camera pulls out to all three stacks
  if (t < 17.2) { const [fy, v] = t < 14.45 ? ['FY24', '₹889 Cr'] : t < 15.0 ? ['FY25', '₹481 Cr'] : ['FY26', '₹252 Cr']; return { at: [16, 0, 1.78], az: -26, sc: 1.05, label: 'LOSS · ' + fy, value: v, col: RED }; }
  if (t < 21.4) return { at: [27, 6.2, 2.05], az: 16, sc: 2.1, label: 'CENTRES', value: String(landed(t)), col: GREEN };
  if (t < 25.2) return { at: [27.6, 1.25, 1.45], az: -20, sc: 1.3, label: 'FOR NEW CENTRES', value: `₹${Math.round(277 * ease(cl((t - 21.55) / 0.45)))} Cr`, col: AMBER };
  return { at: [27, 1.0, 1.6], az: 0, sc: 2.5, label: 'LISTING', value: '00:00', col: AMBER, lit: (t * 1.2) % 1 < 0.62 };
}
function placeBoard(t) {
  const st = boardState(t); board.visible = !!st; if (!st) return;
  board.position.copy(B(...st.at)); board.rotation.set(0, st.az * Math.PI / 180, 0); board.scale.setScalar(st.sc);
  drawBoard(st.label, st.value, st.col, st.lit !== false);
}

// ---------- chalk: the puff a lifter's hands leave in the air ----------
const CHALK_V = `attribute vec4 seed; uniform float lt, spread, rise, size, life, flatten; varying float vA; varying vec2 vUv;
  void main(){ float a = seed.x * 6.2831853, u = seed.y * 2.0 - 1.0, h = sqrt(1.0 - u * u);
    vec3 dir = normalize(vec3(h * cos(a), mix(abs(u), 0.15 * abs(u), flatten), h * sin(a)));
    float tt = max(lt, 0.0), sp = spread * (0.3 + 0.7 * seed.z);
    vec3 p = dir * sp * (1.0 - exp(-3.2 * tt)) + vec3(0.0, rise * tt * (0.4 + seed.w), 0.0)
           + 0.06 * tt * vec3(sin(tt * 2.1 + seed.w * 31.0), 0.0, cos(tt * 1.7 + seed.x * 29.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float s = size * (0.35 + 0.65 * seed.w) * (0.5 + 2.2 * tt);
    mv.xy += position.xy * s; gl_Position = projectionMatrix * mv; vUv = position.xy + 0.5;
    vA = step(0.0, lt) * smoothstep(0.0, 0.06, tt) * (1.0 - smoothstep(life * 0.3, life, tt)) * (0.3 + 0.7 * seed.z) * smoothstep(0.2, 1.0, -mv.z); }`;
const CHALK_F = `uniform float opacity; uniform vec3 color; varying float vA; varying vec2 vUv;
  void main(){ vec2 d = vUv - 0.5; gl_FragColor = vec4(color, exp(-dot(d, d) * 14.0) * vA * opacity); }`;
function chalk(n, o) {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const sd = new Float32Array(n * 4); for (let i = 0; i < sd.length; i++) sd[i] = rnd();
  g.setAttribute('seed', new THREE.InstancedBufferAttribute(sd, 4)); g.instanceCount = n;
  const m = new THREE.ShaderMaterial({ vertexShader: CHALK_V, fragmentShader: CHALK_F, transparent: true, depthWrite: false,
    uniforms: { lt: { value: -1 }, spread: { value: o.spread }, rise: { value: o.rise }, size: { value: o.size }, life: { value: o.life },
      flatten: { value: o.flatten || 0 }, opacity: { value: o.opacity }, color: { value: new THREE.Color(0xe6e9ec) } } });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.position.copy(o.at); mesh.visible = false; scene.add(mesh);
  return { mesh, t0: o.t0 };
}
const CHALK = [
  chalk(700, { at: B(LX, 0, 0.03), t0: HERO_T0 + HERO_FALL, spread: 1.3, rise: 0.14, size: 0.16, life: 0.9, flatten: 1, opacity: 0.2 }),   // the hero dumbbell lands
  chalk(800, { at: B(0.95, 0, 0.26), t0: 7.40, spread: 0.9, rise: 0.3, size: 0.3, life: 1.4, opacity: 0.3 }),                         // clap at the far plates; the crash zoom goes through it
];

// ---------- lights ----------
const key = new THREE.SpotLight(0xfff4e6, 105, 0, 0.5, 1, 2);
key.castShadow = true; key.shadow.mapSize.set(4096, 4096); key.shadow.bias = -0.0002; key.shadow.normalBias = 0.01; key.shadow.radius = 6;
const rimL = new THREE.DirectionalLight(0x6fd8ff, 1.5), rimR = new THREE.DirectionalLight(0xffb478, 1.1);
scene.add(key, key.target, rimL, rimL.target, rimR, rimR.target, new THREE.HemisphereLight(0x8fb4d8, 0x0a0c10, 0.26));

// ---------- post ----------
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(RW, RH, { type: THREE.HalfFloatType, samples: 4 }));
composer.renderToScreen = false;
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 4.6, aperture: 0.0024, maxblur: 0.0095 });
composer.addPass(bokeh);
composer.addPass(new UnrealBloomPass(new THREE.Vector2(RW, RH), 0.13, 0.7, 0.96));
composer.addPass(new OutputPass());
const finish = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, time: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time * 37.0) * 43758.5453); }
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; vec2 d = (vUv - vec2(0.5, 0.36)) * vec2(1.0, 1.25);
      c *= mix(1.0, 0.42, smoothstep(0.28, 0.85, length(d)));
      c += (h(vUv * vec2(${RW}.0, ${RH}.0)) - 0.5) * 0.028; gl_FragColor = vec4(c, 1.0); }`,
});
composer.addPass(finish);
// motion blur: average several sub-frames across the shutter
const accum = new THREE.WebGLRenderTarget(RW, RH, { type: THREE.HalfFloatType });
const addQuad = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: null }, w: { value: 1 } }, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'uniform sampler2D t; uniform float w; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb * w, 1.0); }' }));
const outQuad = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: accum.texture } }, depthTest: false, depthWrite: false,
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb, 1.0); }' }));

const rad = d => d * Math.PI / 180;
// key: [time, ease into this key, target(x,y,z), azimuth, elevation, distance, lens fov, roll]
// ease: 'cut' jumps, 'lin' drifts, 'expo' snaps then settles, 'in' accelerates (crash zoom)
const KEYS = [
  // 1. the mark, top down; spin-crash onto it; the dumbbell lands; snap to a low hero angle and push in
  [0.00, 'cut', [LX, 0, 0], 0, 88, 9.0, 36, 0], [0.55, 'lin', [LX, 0, 0], 0, 88, 8.4, 36, 8], [0.95, 'expo', [LX, 0, 0], 0, 88, 4.9, 36, 30], [1.50, 'lin', [LX, 0, 0], 0, 88, 4.5, 36, 36],
  [1.50, 'cut', [LX, 0, 0.14], 56, 12, 3.8, 36, 0], [1.85, 'expo', [LX, 0, 0.14], 45, 12, 2.4, 36, 0], [3.38, 'lin', [LX, 0, 0.14], 24, 13, 2.05, 36, 0], [3.60, 'in', [LX, 0, 0.14], 20, 10, 0.42, 72, -22],
  // 2. burst out of a plate face to the whole barbell; punch on every plate; crash into the far hub
  [3.60, 'cut', [-0.72, 0, 0.26], -82, 6, 0.5, 58, -35], [4.15, 'expo', [0, 0, 0.26], -44, 21, 5.6, 36, 0], [7.58, 'lin', [0, 0, 0.26], -31, 18, 5.2, 36, 0], [7.80, 'in', [0.9, 0, 0.26], -18, 10, 0.5, 76, 26],
  // 3. start at the foot of the first stack, rise with it, whip to the next two, snap out to all three
  [7.80, 'cut', [8.38, 0, 0.1], 35, 8, 0.6, 62, 20], [8.20, 'expo', [8.38, 0, 0.3], 35, 7, 2.0, 40, 0], [9.75, 'lin', [8.38, 0, 0.55], 30, 8, 2.3, 38, 0],
  [10.05, 'expo', [9.0, 0, 0.75], 24, 7, 2.4, 38, 0], [10.75, 'lin', [9.0, 0, 0.8], 20, 7, 2.4, 38, 0], [11.05, 'expo', [9.62, 0, 1.0], 12, 3, 2.5, 46, 0], [11.90, 'lin', [9.62, 0, 1.05], 6, 3, 2.5, 46, 0],
  [12.20, 'expo', [9, 0, 0.66], 27, 14, 5.9, 36, 0], [12.40, 'lin', [9, 0, 0.66], 25, 14, 5.8, 36, 0], [12.60, 'in', [9.62, 0, 1.15], 20, 8, 0.5, 76, -26],
  // 4. spin down from overhead onto one loaded peg, pull back as it is deloaded, settle on what is left
  [12.60, 'cut', [16, 0, 0.3], 0, 70, 7.2, 36, -90], [13.15, 'expo', [16, 0, 0.42], -38, 7, 2.5, 44, 0], [14.00, 'lin', [16, 0, 0.5], -32, 8, 2.4, 42, 0],
  [14.35, 'expo', [16, 0, 1.0], -26, 13, 4.2, 38, 0], [16.15, 'lin', [16, 0, 0.95], -31, 14, 4.5, 38, 0], [16.55, 'expo', [16, 0, 0.32], -22, 10, 2.2, 40, 0], [17.00, 'lin', [16, 0, 0.3], -18, 9, 2.0, 40, 0],
  [17.20, 'in', [16, 0, 0.22], -14, 7, 0.4, 76, 22],
  // 5. dolly along the first rack as the racks fill, then rise over the new rack to see all eight
  [17.20, 'cut', [25.9, 0.5, 0.55], -62, 8, 1.7, 58, -6], [18.70, 'lin', [28.3, 0.5, 0.6], -58, 9, 1.8, 56, 4], [19.30, 'expo', [27, 4.8, 0.3], 22, 36, 10.5, 36, 0], [21.18, 'lin', [27, 4.8, 0.3], 10, 42, 11.5, 36, 0],
  [21.40, 'in', [27, -0.9, 0.3], 0, 30, 1.2, 72, -18],
  // 6. macro on the first gold dumbbell on the new rack, race along the tier as it fills, pull out
  [21.40, 'cut', [26.78, -1.15, 0.27], -70, 22, 0.9, 55, -12], [22.10, 'lin', [26.78, -1.15, 0.27], -66, 22, 1.0, 52, -6], [23.30, 'lin', [28.1, -1.0, 0.45], -42, 20, 1.2, 50, 4],
  [23.70, 'expo', [27, -0.2, 0.6], -25, 22, 5.0, 38, 0], [24.98, 'lin', [27, -0.2, 0.6], -15, 22, 4.8, 38, 0], [25.20, 'in', [27, -0.9, 0.5], -12, 16, 0.9, 72, 20],
  // 7. overhead, rise to the end card
  [25.20, 'cut', [27, 4, 0], 0, 75, 6, 36, 30], [25.80, 'expo', [27, 4, 0], 0, 35, 13, 36, 0], [28.50, 'lin', [27, 4, 0], 0, 35, 15, 36, 0],
];
const CUTS = KEYS.filter(k => k[1] === 'cut').map(k => k[0]).concat([99]);
const EASE = { lin: k => k, expo: k => 1 - Math.pow(2, -9 * k) * (1 - k), in: k => k * k * k };
const lerp = (a, b, k) => a + (b - a) * k;
function camAt(t) {
  let i = 0;
  while (i < KEYS.length - 1 && (KEYS[i + 1][0] < t || (KEYS[i + 1][0] === t && KEYS[i + 1][1] === 'cut') || (KEYS[i + 1][1] === 'cut' && KEYS[i + 1][0] <= t))) i++;
  const a = KEYS[i], b = KEYS[Math.min(i + 1, KEYS.length - 1)];
  if (b === a || b[1] === 'cut' || b[0] === a[0]) return { g: a[2], az: a[3], el: a[4], d: a[5], fov: a[6], roll: a[7] };
  const k = EASE[b[1]](cl((t - a[0]) / (b[0] - a[0])));
  return { g: a[2].map((v0, n) => lerp(v0, b[2][n], k)), az: lerp(a[3], b[3], k), el: lerp(a[4], b[4], k), d: Math.exp(lerp(Math.log(a[5]), Math.log(b[5]), k)), fov: lerp(a[6], b[6], k), roll: lerp(a[7], b[7], k) };
}
// impacts that kick the camera: [time, strength]
const HITS = [[HERO_T0 + HERO_FALL, 0.07], [4.45, 0.02], [4.70, 0.02], [4.95, 0.025], [5.22, 0.045], [9.76, 0.02], [10.79, 0.02], [11.94, 0.03], [13.95, 0.02]];
// a deloaded plate slides up the peg, clears the top and flies off to the side
function deload(d, t) {
  const lt = t - d.off; if (lt <= 0) return false;
  const top = 1.33, k = cl(lt / 0.32);
  let x = d.x, y = d.rest + (top - d.rest) * k * k, rz = 0;
  if (lt > 0.32) { const p = lt - 0.32; x += d.dir * (2.2 * p + 2.0 * p * p); y = top + 1.0 * p - 1.2 * p * p; rz = d.dir * p * 2.6; }
  d.o.visible = lt < 1.4; d.o.position.set(x, y, 0); d.o.rotation.set(0, d.x * 3 + d.rest * 40, rz);
  return true;
}

function drop(o, x, rest, lt) {
  const k = lt / 0.32;
  if (k <= 0) { o.visible = false; return; }
  o.visible = true;
  let y = rest;
  if (k < 1) y += 1.3 * (1 - k * k);
  else { const b = lt - 0.32; y += 0.03 * Math.abs(Math.sin(b * 26)) * Math.exp(-b * 13); }
  o.position.set(x, y, 0);
  o.rotation.y = x * 3 + rest * 40 + 0.5 * (1 - cl(k));
}
const dummy = new THREE.Object3D(), pos = new THREE.Vector3(), tgt = new THREE.Vector3(), v = new THREE.Vector3();
function fillGrid(mesh, items, kOf, scale) {
  items.forEach((d, i) => {
    const k = kOf(d), pop = k <= 0 ? 0 : k >= 1 ? 1 : 1 + 0.18 * Math.sin(k * Math.PI);
    dummy.position.copy(d.pos); dummy.position.y += 0.14 * (1 - k);
    dummy.rotation.set(0, d.rot, 0); dummy.scale.setScalar(k * pop * scale); dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
}

function pose(t) {
  const c = camAt(t);
  let punch = 0, sx = 0, sy = 0;
  for (const [te, amp] of HITS) { const dt = t - te; if (dt >= 0 && dt < 0.7) { const e = Math.exp(-dt * 8); punch += amp * 2.2 * e; sx += amp * e * Math.sin(dt * 71); sy += amp * e * Math.sin(dt * 93 + 1); } }
  const d = c.d * (1 - Math.min(0.3, punch));
  tgt.copy(B(...c.g));
  pos.copy(B(c.g[0] + d * Math.sin(rad(c.az)) * Math.cos(rad(c.el)), c.g[1] - d * Math.cos(rad(c.az)) * Math.cos(rad(c.el)), c.g[2] + d * Math.sin(rad(c.el))));
  pos.x += sx * Math.min(1, d / 3); pos.y += Math.abs(sy) * Math.min(1, d / 3);
  camera.position.copy(pos); camera.lookAt(tgt); camera.rotateZ(rad(c.roll));
  if (camera.fov !== c.fov) { camera.fov = c.fov; camera.updateProjectionMatrix(); }
  camera.updateMatrixWorld();
  const wide = cl((d - 6) / 7);
  const hgt = 6 + 9 * wide;
  { const lt = t - HERO_T0, k = lt / HERO_FALL; hero.visible = k > 0;
    let y = HERO_Y; if (k < 1) y += 3.2 * (1 - k * k); else { const b = lt - HERO_FALL; y += 0.05 * Math.abs(Math.sin(b * 24)) * Math.exp(-b * 11); }
    hero.position.copy(B(LX, 0, 0)); hero.position.y = y; hero.rotation.set(0, 0.5 + 1.6 * (1 - cl(k)), 0.7 * (1 - cl(k))); }
  key.target.position.copy(tgt); key.position.copy(tgt).add(new THREE.Vector3(-2.2, hgt, 3.2));
  key.intensity = 105 * Math.pow(key.position.distanceTo(tgt) / 7.15, 2) * (1 + 0.15 * wide);
  key.angle = 0.5 + 0.24 * wide;
  rimL.target.position.copy(tgt); rimL.position.copy(tgt).add(new THREE.Vector3(-5, 2.2, -6));
  rimR.target.position.copy(tgt); rimR.position.copy(tgt).add(new THREE.Vector3(6, 1.8, -5));
  bokeh.uniforms.focus.value = camera.position.distanceTo(tgt);
  bokeh.uniforms.aperture.value = 0.0024 * (d > 8 ? 0.45 : d < 1.5 ? 0.22 : 1);
  for (const { o, s, rest, t0 } of LOAD) {
    const k = (t - t0) / SLIDE; o.visible = k > 0;
    const e = 1 - Math.pow(1 - cl(k), 3), b = Math.max(0, t - t0 - SLIDE), kick = 0.01 * Math.sin(b * 30) * Math.exp(-b * 12);
    o.position.copy(B(s * (rest + 1.1 * (1 - e) + (k >= 1 ? kick : 0)), 0, BZ));
    o.rotation.x = (1 - e) * 2.2 * s;
  }
  for (const d of REV) drop(d.o, d.x, d.rest, t - d.t0);
  for (const d of LOSS) if (!deload(d, t)) drop(d.o, d.x, d.rest, t - d.t0);
  fillGrid(gridMesh, GRID, d => smooth((t - d.t0) / 0.3), 1);
  fillGrid(newMesh, NEW, d => smooth((t - d.t0) / 0.3), 1);
  for (const c of CHALK) { const lt = t - c.t0; c.mesh.visible = lt > 0 && lt < 3.2; c.mesh.material.uniforms.lt.value = lt; }
  placeBoard(frameT);
}

const scenesEl = [...document.querySelectorAll('.scene')].map(el => ({ el, s: +el.dataset.s, e: +el.dataset.e }));
const tags = [...document.querySelectorAll('.tag')];

function setTime(tv) {
  frameT = warp(tv);   // the board shows one value per frame, so a counting number doesn't smear across the sub-frames
  renderer.setRenderTarget(accum); renderer.setClearColor(0x000000, 1); renderer.clear();
  for (let i = 0; i < SUB; i++) {
    { const t0 = warp(tv), lo = Math.max(...CUTS.filter(c => c <= t0)), hi = Math.min(...CUTS.filter(c => c > t0)); pose(Math.min(hi - 1e-4, Math.max(lo, warp(tv + (SUB > 1 ? (i / SUB - 0.5) * 0.5 / FPS : 0))))); }
    finish.uniforms.time.value = Math.round(tv * FPS) % 97;
    composer.render();
    renderer.setRenderTarget(accum); renderer.autoClear = false;
    addQuad.material.uniforms.t.value = composer.readBuffer.texture; addQuad.material.uniforms.w.value = 1 / SUB; addQuad.render(renderer);
    renderer.autoClear = true;
  }
  const t = warp(tv);
  pose(t);
  renderer.setRenderTarget(null); outQuad.render(renderer);

  for (const s of scenesEl) {
    const on = t >= s.s && t < s.e;
    s.el.style.display = on ? 'block' : 'none';
    if (!on) continue;
    const lt = t - s.s, len = s.e - s.s;
    const pin = s.s === 0 ? 1 : ease(cl(lt / 0.3));
    const pout = s.e >= TOTAL ? 0 : cl((lt - (len - 0.22)) / 0.22);
    s.el.style.opacity = pin * (1 - pout);
    s.el.style.transform = `translateY(${(1 - pin) * 60 - pout * 40}px)`;
    s.el.querySelectorAll('[data-a]').forEach(n => {
      const [type, st, du] = n.dataset.a.split(',');
      const p = ease(cl((lt - +st) / +du));
      if (type === 'rev') { n.style.clipPath = `inset(-12% -4% ${(1 - p) * 112}% -4%)`; n.style.transform = `translateY(${(1 - p) * 46}px)`; }
      else if (type === 'up') { n.style.opacity = p; n.style.transform = `translateY(${(1 - p) * 36}px)`; }
      else if (type === 'count') { n.textContent = Math.round(p * +n.dataset.to) + n.dataset.suf; }
    });
  }
  for (const el of tags) {
    const s = +el.dataset.s, e = +el.dataset.e, on = t >= s && t < e;
    el.style.display = on ? 'block' : 'none';
    if (!on) continue;
    const name = el.dataset.k, isRev = name.startsWith('rev'), si = +name.slice(-1);
    const items = isRev ? REV : LOSS, cx = isRev ? 9.0 : 16.0;
    const landed = items.filter(d => d.s === si && t >= d.t0 + 0.32).length;
    v.copy(B(cx + (si - 1) * 0.62, 0, 0.027 + landed * STEP + 0.02)).project(camera);
    if (v.z > 1 || Math.abs(v.x) > 0.8 || v.y < -1.1) { el.style.display = 'none'; continue; }
    el.style.left = ((v.x + 1) / 2 * W) + 'px';
    el.style.top = ((1 - v.y) / 2 * H - 26) + 'px';
    el.style.opacity = ease(cl((t - s) / 0.25)) * (1 - cl((t - (e - 0.2)) / 0.2));
  }
  document.getElementById('endscrim').style.opacity = cl((t - 25.2) / 0.5);
  if (window.overlay) window.overlay(tv);
}
window.setTime = setTime;
markReady.then(() => { setTime(+(q.get('t') || 0)); window.sceneReady = true; });

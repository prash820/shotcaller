// The world: one dark stage, one station per beat (a scoreboard over a stack that is counted in), one camera that
// never stops moving. Everything is a pure function of time, so setTime(t) draws second t exactly, every time.
// Replace the stations with objects from your subject (plates for a gym, crates for a warehouse, cups for a cafe):
// the contract is only that window.setTime(t) exists and window.sceneReady turns true.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { FILM, TITLE, BEATS } from './beats.js';
import { overlay } from './overlay.js';

const q = new URLSearchParams(location.search);
const W = 1080, H = 1920, SS = +(q.get('ss') || 1.5);            // drawn at 1.5x and scaled down: cleaner edges
const COL = { green: 0x4dffa0, red: 0xff6b5c, amber: 0xffbe55, blue: 0x5aa0ff };
const SPACING = 9;                                               // distance between stations
const cl = x => Math.max(0, Math.min(1, x));
const ease = p => 1 - Math.pow(1 - cl(p), 3);
const expo = k => { k = cl(k); return 1 - Math.pow(2, -9 * k) * (1 - k); };
const lerp = (a, b, k) => a + (b - a) * k;

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W * SS, H * SS, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x04070c); scene.fog = new THREE.Fog(0x071019, 12, 40);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.18;
const cam = new THREE.PerspectiveCamera(32, W / H, 0.1, 200);
scene.add(new THREE.HemisphereLight(0x9cc8ff, 0x0a0d12, 0.5));

const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x06090d, roughness: 0.28, metalness: 0.5, envMapIntensity: 0.4 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
// back wall of light tubes: gives the camera something to slide past, so every glide reads as movement
{ const tube = new THREE.BoxGeometry(0.07, 6.5, 0.07), warm = new THREE.MeshBasicMaterial({ color: 0xffb469 }), cool = new THREE.MeshBasicMaterial({ color: 0x8fdcff });
  for (let n = -6; n < BEATS.length * 6 + 6; n++) { const m = new THREE.Mesh(tube, n % 3 ? cool : warm); m.position.set(n * 1.5 + 0.4, 3.6, -7 - (n % 2) * 2.5); scene.add(m); } }

// dot-matrix scoreboard: type drawn small, then read back and redrawn as lit dots
const BW = 132, BH = 46, PITCH = 8;
function board(color) {
  const src = document.createElement('canvas'); src.width = BW; src.height = BH; const sg = src.getContext('2d', { willReadFrequently: true });
  const out = document.createElement('canvas'); out.width = BW * PITCH; out.height = BH * PITCH; const og = out.getContext('2d');
  const tex = new THREE.CanvasTexture(out); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.0 * BH / BW), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  const hex = '#' + new THREE.Color(color).getHexString(); let last = null;
  const fit = (text, weight, px, maxW) => { let s = px; do { sg.font = `${weight} ${s}px "Avenir Next Condensed", "Arial Narrow", sans-serif`; s -= 1; } while (sg.measureText(text).width > maxW && s > 6); };
  const draw = (label, value, lit) => {
    const key = label + '|' + value + '|' + lit.toFixed(2); if (key === last) return; last = key;
    sg.fillStyle = '#000'; sg.fillRect(0, 0, BW, BH); sg.fillStyle = '#fff'; sg.textAlign = 'center'; sg.textBaseline = 'middle';
    fit(label, 600, 11, BW - 10); sg.fillText(label, BW / 2, 9);
    fit(value, 800, 30, BW - 10); sg.fillText(value, BW / 2, 29);
    const px = sg.getImageData(0, 0, BW, BH).data;
    og.fillStyle = '#040705'; og.fillRect(0, 0, out.width, out.height);
    for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) {
      const v = px[(y * BW + x) * 4] / 255 * lit;
      og.globalAlpha = 0.07 + 0.93 * v; og.fillStyle = v > 0.05 ? (y < 16 ? '#ffcf7a' : hex) : '#3a463f';
      og.beginPath(); og.arc(x * PITCH + PITCH / 2, y * PITCH + PITCH / 2, PITCH * 0.36, 0, 7); og.fill();
    }
    og.globalAlpha = 1; tex.needsUpdate = true;
  };
  return { mesh, draw };
}

const discGeo = new THREE.CylinderGeometry(0.8, 0.8, 0.14, 64);
const stations = BEATS.map((b, i) => {
  const x = i * SPACING, g = new THREE.Group(); g.position.x = x; scene.add(g);
  const bd = board(COL[b.color]); bd.mesh.position.set(0, 3.45, 0); g.add(bd.mesh);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(3.16, 1.2, 0.08), new THREE.MeshStandardMaterial({ color: 0x15191d, roughness: 0.6 })); frame.position.set(0, 3.45, -0.05); g.add(frame);
  for (const sx of [-1.2, 1.2]) { const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 8, 6), new THREE.MeshBasicMaterial({ color: 0x1a1e22 })); wire.position.set(sx, 8.5, -0.05); g.add(wire); }
  const mats = [0.5, 0.32].map(k => new THREE.MeshPhysicalMaterial({ color: new THREE.Color(COL[b.color]).multiplyScalar(k), roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.2 }));   // two shades, so the count reads
  const discs = Array.from({ length: b.units }, (_, n) => { const m = new THREE.Mesh(discGeo, mats[n % 2]); m.castShadow = m.receiveShadow = true; g.add(m); return m; });
  const lamp = new THREE.SpotLight(0xfff1dd, 420, 26, 0.42, 0.7); lamp.position.set(-3.5, 8, 6); lamp.target.position.set(0, 1, 0); lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); g.add(lamp, lamp.target);
  return { b, x, bd, discs };
});

// where each beat ends: the next one's start, or the end card
const endOf = i => (i + 1 < BEATS.length ? BEATS[i + 1].at : FILM.end);
const fmt = n => Math.round(n).toLocaleString('en-IN');

function camera(t) {
  // which station we are at, and how far into the glide from the one before
  let i = 0; while (i + 1 < BEATS.length && t >= BEATS[i + 1].at - 0.35) i++;
  const from = i === 0 ? 0 : stations[i - 1].x, g = i === 0 ? 1 : expo((t - (BEATS[i].at - 0.35)) / 0.9);
  const x = lerp(from, stations[i].x, g);
  const start = i === 0 ? 0 : BEATS[i].at, k = cl((t - start) / (endOf(i) - start));       // progress through this beat
  const hook = 1 - ease((t - (TITLE.until - 0.5)) / 0.9);                                    // 1 during the hook: wide and low
  const out = ease((t - (FILM.end - 2.6)) / 1.6);                                            // pull back for the end card
  const z = 10.8 - 1.6 * k + 5.5 * hook + 4.0 * out, side = lerp(2.6, -1.4, k) + (i % 2 ? -1 : 0);
  cam.position.set(x + side, 2.6 + 0.4 * hook + 1.0 * out, z);
  cam.lookAt(x, 2.25 + 2.9 * hook + 1.3 * out, 0);          // in the hook and the end card the world sits low, under the type
}

function setTime(t) {
  for (const [i, s] of stations.entries()) {
    const lt = t - s.b.at, per = Math.min(0.12, 1.5 / s.b.units);
    s.discs.forEach((m, n) => {                                  // each disc drops onto the stack with a small bounce
      const k = cl((lt - 0.35 - n * per) / 0.3), fall = 1 - k, bounce = k >= 1 ? Math.exp(-(lt - 0.65 - n * per) * 9) * 0.05 * Math.abs(Math.sin((lt - 0.65 - n * per) * 22)) : 0;
      m.visible = lt > 0.35 + n * per - 0.001; m.position.y = 0.07 + n * 0.145 + fall * fall * 1.1 + bounce; m.rotation.y = n * 0.7 + fall * 2;
    });
    const c = ease((lt - 0.3) / 1.3), lit = i === 0 ? cl(0.25 + lt / 0.25) : cl(lt / 0.25 + 0.12);    // the board counts up as the line is spoken
    s.bd.draw(s.b.label, lt < 0.25 ? '' : s.b.prefix + fmt(s.b.value * c) + s.b.suffix, Math.max(0.12, lit));
  }
  camera(t); renderer.render(scene, cam); overlay(t);
}
window.setTime = setTime;
document.fonts.ready.then(() => { setTime(+(q.get('t') || 0)); window.sceneReady = true; });

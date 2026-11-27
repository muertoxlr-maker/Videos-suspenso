// Kit del cartoon de Napoleón: materiales toon (rampa suave de 2 tonos), texturas pintadas en canvas y utilidades.
// Todo es geometría 3D real para que el InkPass (../alex/ink.ts) dibuje los contornos.
import * as THREE from "three";

export const rng = (seed: number) => {
  let s = (seed * 9301 + 49297) % 233280 || 1;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
};
export const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smoother = (x: number) => { const u = clamp01(x); return u * u * u * (u * (6 * u - 15) + 10); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const cache = new Map<string, THREE.CanvasTexture>();
export const ctex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, r: () => number) => void, seed = 7) => {
  let t = cache.get(key);
  if (!t) {
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    draw(cv.getContext("2d")!, rng(seed + key.length * 131));
    t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    cache.set(key, t);
  }
  return t;
};
export const rep = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.repeat.set(x, y); c.needsUpdate = true; return c; };

// ---------- toon material: shade 0.3 / lit 1.0, soft terminator ----------
let flatMode = false;
export const setFlat = (v: boolean) => { flatMode = v; };
const grads: Record<string, THREE.DataTexture> = {};
const gradTex = () => {
  const key = flatMode ? "flat" : "toon";
  if (grads[key]) return grads[key];
  const n = 256, d = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1);
    const v = flatMode ? 0.75 + 0.25 * x : 0.3 + 0.7 * smooth((x - 0.47) / 0.16) - 0.06 * (1 - smooth(x / 0.35));
    d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = Math.round(255 * Math.max(0, v)); d[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(d, n, 1, THREE.RGBAFormat);
  t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true;
  grads[key] = t;
  return t;
};
export const toon = (color: THREE.ColorRepresentation, map?: THREE.Texture | null, extra: THREE.MeshToonMaterialParameters = {}) =>
  new THREE.MeshToonMaterial({ color, map: map ?? null, gradientMap: gradTex(), ...extra });

export const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0, shadow = true) => {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; return o;
};
export const box = (w: number, h: number, d: number, m: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
export const ball = (rx: number, ry: number, rz: number, m: THREE.Material, x = 0, y = 0, z = 0, seg = 32) => {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)); g.scale(rx, ry, rz); return mesh(g, m, x, y, z);
};
export const cyl = (r0: number, r1: number, h: number, m: THREE.Material, x = 0, y = 0, z = 0, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r0, h, seg), m, x, y, z);

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
/** unit cylinder (height 1 along y) placed between two points */
export const between = (o: THREE.Object3D, a: THREE.Vector3Like, b: THREE.Vector3Like) => {
  _a.set(a.x, a.y, a.z); _b.set(b.x, b.y, b.z);
  const len = _b.distanceTo(_a);
  o.position.copy(_a).add(_b).multiplyScalar(0.5);
  _b.sub(_a).normalize();
  o.quaternion.setFromUnitVectors(_up, _b);
  o.scale.set(1, Math.max(len, 1e-4), 1);
};

// ---------- painted textures ----------
export const grassTex = (key: string, base: string, dark: string, light: string, extra: string) => ctex(key, 1024, 1024, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 90; i++) { // soft patches
    const x = r() * 1024, y = r() * 1024, rr = 40 + r() * 140, gr = g.createRadialGradient(x, y, 0, x, y, rr);
    const c = r() < 0.5 ? dark : light; gr.addColorStop(0, c + "44"); gr.addColorStop(1, c + "00");
    g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr);
  }
  g.lineCap = "round";
  for (let i = 0; i < 14000; i++) { // blades: short strokes along v (toward the camera on the ground)
    const x = r() * 1024, y = r() * 1024, l = 16 + r() * 44, a = (r() - 0.5) * 0.5;
    const k = r(); g.strokeStyle = k < 0.45 ? dark : k < 0.85 ? light : extra;
    g.globalAlpha = 0.35 + r() * 0.5; g.lineWidth = 1.5 + r() * 2.2;
    for (const dx of [0, 1024, -1024]) for (const dy of [0, 1024, -1024]) {
      if ((dx && x > 60 && x < 964) || (dy && y > 60 && y < 964)) continue;
      g.beginPath(); g.moveTo(x + dx, y + dy); g.lineTo(x + dx + Math.sin(a) * l, y + dy - Math.cos(a) * l); g.stroke();
    }
  }
  g.globalAlpha = 1;
});

export const dirtTex = () => ctex("dirt", 512, 512, (g, r) => {
  g.fillStyle = "#e09246"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "rgba(170,92,40,0.35)" : "rgba(250,190,110,0.35)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 2 + r() * 7, 1 + r() * 3, r() * 3, 0, 6.3); g.fill(); }
});

export const woodTex = (key: string, base: string, dark: string, light: string) => ctex(key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) {
    const y = r() * 512; g.strokeStyle = r() < 0.6 ? dark : light; g.globalAlpha = 0.25 + r() * 0.35; g.lineWidth = 1 + r() * 3;
    g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * 0.02 + i) * 3); g.stroke();
  }
  g.globalAlpha = 1;
});

/** cream plank board with the RABBITS letters (front face of the sign panel) */
export const signTex = (w: number, h: number, letters: string) => ctex("sign_" + letters, 4096, Math.round((4096 * h) / w), (g, r) => {
  const W = 4096, H = Math.round((4096 * h) / w);
  g.fillStyle = "#f3dfc4"; g.fillRect(0, 0, W, H);
  const n = 4;
  for (let k = 0; k < n; k++) {
    const y0 = (k * H) / n;
    g.fillStyle = k % 2 ? "#efd8bb" : "#f6e4cc"; g.fillRect(0, y0, W, H / n);
    g.fillStyle = "rgba(150,110,80,0.55)"; g.fillRect(0, y0, W, 3);
    for (let j = 0; j < 30; j++) { g.fillStyle = `rgba(180,140,100,${0.08 + r() * 0.1})`; g.fillRect(r() * W, y0 + r() * (H / n), 60 + r() * 300, 2); }
    let x = r() * 600; // plank joints
    while (x < W) { g.fillStyle = "rgba(140,100,70,0.5)"; g.fillRect(x, y0, 3, H / n); x += 700 + r() * 900; }
  }
  g.fillStyle = "#c8352b"; g.strokeStyle = "#7a1c18"; g.lineWidth = 6;
  g.font = `${Math.round(H * 0.6)}px MontBlack, "Arial Black", sans-serif`;
  g.textAlign = "center"; g.textBaseline = "middle";
  const cx = W * 0.5, cy = H * 0.54;
  g.save(); g.translate(cx, cy); g.scale(1.08, 1); g.fillText(letters, 0, 0); g.restore();
});

/** carriage panels: navy with grooves (one tile = one panel 0.5 m wide) */
export const panelTex = () => ctex("panel", 256, 512, (g) => {
  g.fillStyle = "#2c2b52"; g.fillRect(0, 0, 256, 512);
  g.fillStyle = "#3a3968"; g.fillRect(14, 10, 228, 492);
  g.fillStyle = "#2f2e58"; g.fillRect(24, 20, 208, 472);
  g.fillStyle = "#141328"; g.fillRect(0, 0, 6, 512); g.fillRect(250, 0, 6, 512);
});

/** tent walls: pale pink with red stripes */
export const tentTex = () => ctex("tent", 512, 256, (g) => {
  g.fillStyle = "#f6e2e2"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 4; i++) { g.fillStyle = "#e23c2e"; g.fillRect(i * 128 + 44, 0, 40, 256); }
});

/** French tricolour */
export const flagTex = () => ctex("flag", 96, 64, (g) => {
  g.fillStyle = "#2f4fae"; g.fillRect(0, 0, 32, 64); g.fillStyle = "#f4f0f0"; g.fillRect(32, 0, 32, 64); g.fillStyle = "#d8352a"; g.fillRect(64, 0, 32, 64);
});

/** flat streak cloud (cream lens, slightly darker belly) */
export const streakTex = (seed: number) => ctex("streak" + seed, 1024, 256, (g) => {
  const r = rng(seed * 31 + 5);
  const lens = (cx: number, cy: number, w: number, h: number, bend: number, col: string) => {
    g.fillStyle = col; g.beginPath(); g.moveTo(cx - w / 2, cy);
    g.quadraticCurveTo(cx - w * 0.1, cy - h - bend, cx + w / 2, cy - bend * 0.6);
    g.quadraticCurveTo(cx + w * 0.05, cy + h * 0.35 - bend * 0.2, cx - w / 2, cy); g.fill();
  };
  g.filter = "blur(2px)";
  const n = 1 + Math.floor(r() * 2);
  for (let i = 0; i < n; i++) {
    const cx = 512 + (r() - 0.5) * 200, cy = 150 + (r() - 0.5) * 60, w = 700 + r() * 280, h = 40 + r() * 40, b = 20 + r() * 30;
    lens(cx, cy + 6, w, h, b, "#e6b98e");
    lens(cx - 10, cy, w * 0.97, h * 0.9, b, "#f1d49e");
  }
});

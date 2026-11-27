// Emú 3D toon (mismo lenguaje visual que los conejos de ../napoleon/rabbits.ts): cuerpo grande y esponjoso gris café
// con textura de plumas, cuello largo y delgado que se vuelve azulado cerca de la cabeza, cabeza chica con pico oscuro
// y ojos grandes de caricatura, patas largas con la «rodilla» (tobillo) hacia atrás y tres dedos.
// Manada instanciada: cada pieza es un InstancedMesh y todas comparten la matriz raíz del emú.
// Espacio local: mira a +z, pies en y = 0, ~1.75 m hasta la coronilla.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { toon, ctex, rng } from "../napoleon/kit";

// ---------- texturas ----------
/** plumas: mechones largos colgando hacia abajo, gris café con puntas claras y oscuras */
export const featherTex = () => ctex("emuFeather", 1024, 1024, (g, r) => {
  g.fillStyle = "#a89886"; g.fillRect(0, 0, 1024, 1024);
  g.lineCap = "round";
  for (let i = 0; i < 5200; i++) {
    const x = r() * 1024, y = r() * 1024, l = 30 + r() * 70, a = (r() - 0.5) * 0.5, k = r();
    g.strokeStyle = k < 0.3 ? "#7a6a5c" : k < 0.7 ? "#bcae9e" : k < 0.9 ? "#8e7e6e" : "#d8ccbe";
    g.globalAlpha = 0.35 + r() * 0.35; g.lineWidth = 3 + r() * 5;
    for (const dx of [0, 1024, -1024]) for (const dy of [0, 1024, -1024]) {
      g.beginPath(); g.moveTo(x + dx, y + dy); g.quadraticCurveTo(x + dx + Math.sin(a) * l * 0.5 + 6, y + dy + l * 0.5, x + dx + Math.sin(a) * l, y + dy + l); g.stroke();
    }
  }
  g.globalAlpha = 1;
});

const colorize = (g: THREE.BufferGeometry, col: string | ((p: THREE.Vector3) => THREE.Color)) => {
  const n = g.attributes.position.count, a = new Float32Array(n * 3), p = new THREE.Vector3();
  const c0 = typeof col === "string" ? new THREE.Color(col) : null;
  for (let i = 0; i < n; i++) {
    p.fromBufferAttribute(g.attributes.position as THREE.BufferAttribute, i);
    const c = c0 ?? (col as (p: THREE.Vector3) => THREE.Color)(p);
    a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g;
};
const sph = (rx: number, ry: number, rz: number, x: number, y: number, z: number, seg = 20) => {
  const g = new THREE.SphereGeometry(1, seg, Math.max(10, Math.round(seg * 0.7))); g.scale(rx, ry, rz); g.translate(x, y, z); return g;
};

// ---------- geometrías (en coordenadas locales del emú) ----------
export const BODY = { y: 1.0, rx: 0.33, ry: 0.3, rz: 0.46 };
export const NECK_BASE = new THREE.Vector3(0, 1.16, 0.3);
export const HIP = { x: 0.13, y: 0.84, z: 0.0 };

/** cuerpo: bola esponjosa + «falda» de plumas que cuelga + cola caída; con UV de esfera para la textura */
const bodyGeo = () => {
  const parts = [
    sph(BODY.rx, BODY.ry, BODY.rz, 0, BODY.y, -0.04, 32),
    sph(0.345, 0.2, 0.48, 0, 0.9, -0.08, 28),        // falda baja
    sph(0.24, 0.22, 0.22, 0, 0.94, -0.42, 20),       // cola caída
    sph(0.2, 0.22, 0.2, 0, 1.1, 0.3, 20),            // pecho que sube al cuello
  ];
  return mergeGeometries(parts.map((p) => p.toNonIndexed()));
};

const NECK_LEN = 0.62;
/** cuello + cabeza en el espacio del cuello: origen en la base, el cuello sube por +y (ligeramente hacia adelante) */
const neckGeo = () => {
  const lo = new THREE.Color("#9a8a78"), hi = new THREE.Color("#6f8fb8"), head = new THREE.Color("#5f7fa6");
  const neck = new THREE.CylinderGeometry(0.06, 0.1, NECK_LEN, 16, 8, false);
  neck.translate(0, NECK_LEN / 2, 0);
  colorize(neck, (p) => lo.clone().lerp(hi, Math.min(1, Math.max(0, (p.y - 0.12) / 0.38))));
  // plumitas del cuello (abajo, cafés)
  const fluff = colorize(sph(0.15, 0.22, 0.14, 0, 0.12, 0, 14), "#9a8a78");
  // cabeza: chica, un poco alargada hacia adelante, con copete oscuro
  const hy = NECK_LEN + 0.02;
  const h = colorize(sph(0.115, 0.105, 0.14, 0, hy, 0.04, 22), head.getStyle());
  const crown = colorize(sph(0.09, 0.045, 0.1, 0, hy + 0.075, 0.01, 14), "#4a3e38");
  // pico: corto, ancho y oscuro (pato-aplanado, no punta de gallina)
  const beak = new THREE.ConeGeometry(0.055, 0.16, 14); beak.rotateX(Math.PI / 2); beak.scale(1.15, 0.6, 1); beak.translate(0, hy - 0.018, 0.23);
  colorize(beak, "#2a2420");
  // ojos grandes de caricatura a los lados-frente
  const eyes: THREE.BufferGeometry[] = [];
  for (const s of [-1, 1]) {
    eyes.push(colorize(sph(0.055, 0.064, 0.03, s * 0.078, hy + 0.02, 0.1, 14), "#ffffff"));
    eyes.push(colorize(sph(0.03, 0.036, 0.016, s * 0.09, hy + 0.016, 0.122, 12), "#17111c"));
    eyes.push(colorize(sph(0.01, 0.01, 0.006, s * 0.086, hy + 0.034, 0.136, 8), "#ffffff"));
  }
  return mergeGeometries([neck, fluff, h, crown, beak, ...eyes].map((p) => p.toNonIndexed()));
};
const HY = NECK_LEN + 0.02, EYE_Y = HY + 0.02;
/** párpados (mitad de arriba de cada ojo, del color de la cabeza): se escalan en y para el gesto presumido */
const lidGeo = () => {
  const parts: THREE.BufferGeometry[] = [];
  for (const s of [-1, 1]) {
    const g = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2); g.scale(0.062, 0.07, 0.036); g.translate(s * 0.08, 0, 0.102);
    parts.push(g.toNonIndexed());
  }
  return mergeGeometries(parts);
};
const toesGeo = () => {
  const parts: THREE.BufferGeometry[] = [];
  for (const a of [-0.45, 0, 0.45]) { const t = sph(0.022, 0.016, 0.075, 0, 0.016, 0.06, 10); t.rotateY(a); parts.push(t); }
  parts.push(sph(0.03, 0.025, 0.03, 0, 0.022, 0, 10));
  return mergeGeometries(parts.map((p) => p.toNonIndexed()));
};

// ---------- pose ----------
export type EmuPose = {
  x: number; y?: number; z: number; yaw: number; s?: number; col?: number;
  pitch?: number;            // inclinación del cuerpo (+ = hacia adelante)
  neck?: number;             // inclinación del cuello (+ = hacia adelante/abajo); 0.25 = parado normal
  neckYaw?: number;          // giro del cuello hacia los lados
  lid?: number;              // párpados 0 (abiertos) .. 1 (medio cerrados, presumido)
  run?: number;              // fase del ciclo de carrera (radianes); undefined = parado
  runK?: number;             // amplitud de la zancada 0..1
};

/** puntos de la pata (cadera, tobillo hacia atrás, pie) en espacio local, según la fase */
export const legPts = (side: number, ph: number | undefined, k = 1): [THREE.Vector3, THREE.Vector3, THREE.Vector3] => {
  const hip = new THREE.Vector3(side * HIP.x, HIP.y, HIP.z);
  if (ph === undefined) return [hip, new THREE.Vector3(side * 0.14, 0.46, -0.13), new THREE.Vector3(side * 0.14, 0.03, 0.02)];
  const p = ph + (side > 0 ? Math.PI : 0), s = Math.sin(p), c = Math.cos(p);
  // pie: elipse adelante-atrás; arriba solo en la fase de vuelo
  const fz = 0.42 * k * s, fy = 0.03 + Math.max(0, c) * 0.3 * k;
  const foot = new THREE.Vector3(side * 0.13, fy, fz);
  // tobillo hacia atrás: a media distancia, empujado hacia -z
  const mid = hip.clone().add(foot).multiplyScalar(0.5);
  const d = hip.distanceTo(foot), L = 0.46, back = Math.sqrt(Math.max(0.0001, L * L - (d / 2) * (d / 2)));
  const ankle = new THREE.Vector3(side * 0.14, mid.y + 0.02, mid.z - back * 0.95);
  return [hip, ankle, foot];
};

export const EMU_COLS = ["#ffffff", "#e8ddd0", "#f4ece2", "#d8ccbe", "#fff6ea", "#e0d4c6"];

export class Flock {
  body: THREE.InstancedMesh; neck: THREE.InstancedMesh; lid: THREE.InstancedMesh; up: THREE.InstancedMesh; lo: THREE.InstancedMesh; knee: THREE.InstancedMesh; toes: THREE.InstancedMesh;
  private n = 0; private cols = EMU_COLS.map((c) => new THREE.Color(c));
  private M = new THREE.Matrix4(); private A = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(0, 0, 0, "YXZ");
  private v = new THREE.Vector3(); private one = new THREE.Vector3(1, 1, 1); private up_ = new THREE.Vector3(0, 1, 0);
  constructor(cap: number) {
    const leg = toon("#8f8a86");
    this.body = new THREE.InstancedMesh(bodyGeo(), toon("#ffffff", featherTex()), cap);
    this.neck = new THREE.InstancedMesh(neckGeo(), toon("#ffffff", null, { vertexColors: true }), cap);
    this.up = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.05, 1, 12), leg, cap * 2);
    this.lo = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.036, 1, 12), leg, cap * 2);
    this.knee = new THREE.InstancedMesh(new THREE.SphereGeometry(0.046, 12, 10), leg, cap * 2);
    this.toes = new THREE.InstancedMesh(toesGeo(), toon("#6f6a66"), cap * 2);
    this.lid = new THREE.InstancedMesh(lidGeo(), toon("#5f7fa6"), cap);
    for (const o of this.all()) { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = false; o.count = 0; }
    this.body.setColorAt(0, this.cols[0]);
  }
  all() { return [this.body, this.neck, this.up, this.lo, this.knee, this.toes, this.lid]; }
  begin() { this.n = 0; }
  private seg(im: THREE.InstancedMesh, idx: number, root: THREE.Matrix4, a: THREE.Vector3, b: THREE.Vector3) {
    const len = a.distanceTo(b);
    this.v.copy(b).sub(a).normalize(); this.q.setFromUnitVectors(this.up_, this.v);
    this.A.compose(a.clone().add(b).multiplyScalar(0.5), this.q, new THREE.Vector3(1, len, 1));
    im.setMatrixAt(idx, this.M.multiplyMatrices(root, this.A));
  }
  add(p: EmuPose) {
    if (this.n >= this.body.instanceMatrix.count) return;
    const i = this.n++, s = p.s ?? 1;
    const run = p.run, k = p.runK ?? 1;
    const bob = run === undefined ? 0 : Math.abs(Math.sin(run)) * 0.06 * k;
    this.e.set(p.pitch ?? (run === undefined ? 0 : 0.18 * k), p.yaw, 0); this.q.setFromEuler(this.e);
    const root = new THREE.Matrix4().compose(new THREE.Vector3(p.x, (p.y ?? 0) + bob * s, p.z), this.q, this.one.clone().setScalar(s));
    this.body.setMatrixAt(i, root);
    this.body.setColorAt(i, this.cols[(p.col ?? 0) % this.cols.length]);
    // cuello: base en NECK_BASE, inclinado; al correr se estira hacia adelante
    const nk = p.neck ?? (run === undefined ? 0.25 : 0.55);
    const ne = new THREE.Euler(nk, p.neckYaw ?? 0, 0, "YXZ");
    const nm = new THREE.Matrix4().compose(NECK_BASE, new THREE.Quaternion().setFromEuler(ne), this.one);
    const neckW = new THREE.Matrix4().multiplyMatrices(root, nm);
    this.neck.setMatrixAt(i, neckW);
    const lid = Math.max(0.0001, p.lid ?? 0);
    this.lid.setMatrixAt(i, new THREE.Matrix4().multiplyMatrices(neckW, new THREE.Matrix4().compose(new THREE.Vector3(0, EYE_Y, 0), new THREE.Quaternion(), new THREE.Vector3(1.04, lid, 1.04))));
    // patas (en el espacio del cuerpo, pero sin la inclinación del cuerpo para que los pies toquen el suelo)
    this.e.set(0, p.yaw, 0); this.q.setFromEuler(this.e);
    const legRoot = new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y ?? 0, p.z), this.q, this.one.clone().setScalar(s));
    for (const [j, side] of [[0, -1], [1, 1]] as const) {
      const [h, a, f] = legPts(side, run, k);
      h.y += bob;
      const idx = i * 2 + j;
      this.seg(this.up, idx, legRoot, h, a);
      this.seg(this.lo, idx, legRoot, a, f);
      this.knee.setMatrixAt(idx, this.M.multiplyMatrices(legRoot, this.A.makeTranslation(a.x, a.y, a.z)));
      this.toes.setMatrixAt(idx, this.M.multiplyMatrices(legRoot, this.A.makeTranslation(f.x, f.y - 0.02, f.z)));
    }
  }
  end() {
    const n = this.n;
    this.body.count = this.neck.count = this.lid.count = n; this.up.count = this.lo.count = this.knee.count = this.toes.count = n * 2;
    for (const o of this.all()) o.instanceMatrix.needsUpdate = true;
    if (this.body.instanceColor) this.body.instanceColor.needsUpdate = true;
  }
}

/** picoteo: cuello baja al trigo y sube (u = fase en ciclos) */
export const peck = (u: number) => {
  const f = ((u % 1) + 1) % 1;
  const d = f < 0.35 ? Math.sin((Math.PI * f) / 0.35) : 0;
  return { neck: 0.25 + 1.55 * d, pitch: 0.28 * d };
};

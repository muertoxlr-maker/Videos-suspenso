// Conejos 3D instanciados: pelaje (color por instancia) + detalles (ojos, orejas rosas, nariz) con colores por vértice.
// Ambos InstancedMesh comparten la misma matriz por conejo. El conejo mira a +z, suelo en y = 0, ~0.45 m de alto.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { toon } from "./kit";

type Part = { s: [number, number, number]; p: [number, number, number]; rx?: number; rz?: number; col?: string };
const partGeo = (q: Part, seg = 14) => {
  const g = new THREE.SphereGeometry(1, seg, Math.max(8, Math.round(seg * 0.7)));
  g.scale(...q.s);
  if (q.rx) g.rotateX(q.rx);
  if (q.rz) g.rotateZ(q.rz);
  g.translate(...q.p);
  if (q.col) {
    const c = new THREE.Color(q.col), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  }
  return g;
};
const ear = (s: number): Part => ({ s: [0.034, 0.125, 0.024], p: [s * 0.048, 0.4, 0.085], rx: -0.12, rz: -s * 0.2 });
const FUR: Part[] = [
  { s: [0.15, 0.135, 0.175], p: [0, 0.135, -0.03] },   // body
  { s: [0.118, 0.108, 0.106], p: [0, 0.255, 0.115] },  // head
  ear(-1), ear(1),
  { s: [0.048, 0.046, 0.046], p: [0, 0.16, -0.2] },    // tail
  { s: [0.034, 0.03, 0.05], p: [-0.06, 0.03, 0.11] }, { s: [0.034, 0.03, 0.05], p: [0.06, 0.03, 0.11] },
  { s: [0.045, 0.032, 0.085], p: [-0.095, 0.028, -0.07] }, { s: [0.045, 0.032, 0.085], p: [0.095, 0.028, -0.07] },
];
const inner = (s: number): Part => ({ s: [0.019, 0.09, 0.012], p: [s * 0.048, 0.4, 0.103], rx: -0.12, rz: -s * 0.2, col: "#f4a3b4" });
const detail = (bad: boolean): Part[] => [
  inner(-1), inner(1),
  { s: [0.034, 0.041, 0.02], p: [-0.05, 0.268, 0.203], col: bad ? "#141014" : "#ffffff" },
  { s: [0.034, 0.041, 0.02], p: [0.05, 0.268, 0.203], col: bad ? "#141014" : "#ffffff" },
  { s: bad ? [0.04, 0.05, 0.016] : [0.019, 0.025, 0.012], p: [-0.052, 0.264, 0.219], col: "#17111c" },
  { s: bad ? [0.04, 0.05, 0.016] : [0.019, 0.025, 0.012], p: [0.052, 0.264, 0.219], col: "#17111c" },
  { s: [0.008, 0.008, 0.005], p: [-0.046, 0.276, 0.232], col: bad ? "#17111c" : "#ffffff" },
  { s: [0.008, 0.008, 0.005], p: [0.058, 0.276, 0.232], col: bad ? "#17111c" : "#ffffff" },
  { s: [0.019, 0.014, 0.012], p: [0, 0.236, 0.222], col: "#ea7a8e" },
];

export const FUR_COLS = ["#f7f1ec", "#f7f1ec", "#f7f1ec", "#f3e2cc", "#eeb07a", "#d07a42", "#8a4e33", "#cdbfd6", "#f7f1ec", "#e8c49c"];

export type Bunny = { x: number; y: number; z: number; yaw: number; pitch?: number; roll?: number; s?: number; sq?: number; col: number };

export class Swarm {
  fur: THREE.InstancedMesh; det: THREE.InstancedMesh;
  private n = 0; private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(0, 0, 0, "YXZ");
  private v = new THREE.Vector3(); private sc = new THREE.Vector3(); private cols: THREE.Color[];
  constructor(cap: number, bad = false) {
    const furG = mergeGeometries(FUR.map((p) => partGeo(p)));
    const detG = mergeGeometries(detail(bad).map((p) => partGeo(p, 10)));
    this.fur = new THREE.InstancedMesh(furG, toon("#ffffff"), cap);
    this.det = new THREE.InstancedMesh(detG, toon("#ffffff", null, { vertexColors: true }), cap);
    for (const o of [this.fur, this.det]) { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = false; o.count = 0; }
    this.det.castShadow = false;
    this.cols = FUR_COLS.map((c) => new THREE.Color(c));
    this.fur.setColorAt(0, this.cols[0]);
  }
  begin() { this.n = 0; }
  add(b: Bunny) {
    if (this.n >= this.fur.instanceMatrix.count) return;
    const s = b.s ?? 1, sq = b.sq ?? 1;
    this.e.set(b.pitch ?? 0, b.yaw, b.roll ?? 0); this.q.setFromEuler(this.e);
    this.sc.set(s / Math.sqrt(sq), s * sq, s / Math.sqrt(sq));
    this.m.compose(this.v.set(b.x, b.y, b.z), this.q, this.sc);
    this.fur.setMatrixAt(this.n, this.m); this.det.setMatrixAt(this.n, this.m);
    this.fur.setColorAt(this.n, this.cols[b.col % this.cols.length]);
    this.n++;
  }
  end() {
    this.fur.count = this.det.count = this.n;
    this.fur.instanceMatrix.needsUpdate = true; this.det.instanceMatrix.needsUpdate = true;
    if (this.fur.instanceColor) this.fur.instanceColor.needsUpdate = true;
  }
}

/** hop cycle: returns lift (m), pitch (rad), squash for phase u in [0,1) */
export const hop = (u: number, h = 0.16) => {
  const f = ((u % 1) + 1) % 1;
  const air = f < 0.7 ? Math.sin((Math.PI * f) / 0.7) : 0;
  const land = f >= 0.7 ? Math.sin((Math.PI * (f - 0.7)) / 0.3) : 0;
  return { y: h * air, pitch: -0.35 * Math.cos((Math.PI * f) / 0.7) * (f < 0.7 ? 1 : 0) + 0.15 * land, sq: 1 + 0.12 * air - 0.18 * land };
};

// Napoleón 3D toon: cabeza grande (cara pintada en textura equirectangular), bicornio extruido con escarapela,
// levita azul marino (torno con textura de camisa/solapas), brazos y piernas de tubo entre puntos (poses = puntos).
// Mira a +z en su espacio local; pies en y = 0.
import * as THREE from "three";
import { toon, ctex, between, ball, mesh } from "./kit";

type V = [number, number, number];
export type Limb = [V, V, V]; // root (shoulder / hip), middle (elbow / knee), end (hand / foot)
export type NapPose = {
  x: number; y: number; z: number; yaw: number; lean?: number; roll?: number; bob?: number;
  headYaw?: number; headPitch?: number; headRoll?: number;
  armR: Limb; armL: Limb; legR: Limb; legL: Limb; mouth?: number;
};

const SKIN = "#f8cdb2", NAVY = "#5b5986", INK = "#22172a";
const HEAD = { rx: 0.27, ry: 0.31, rz: 0.25, cy: 0.27 }; // relative to the neck pivot (y = 1.08)

// ---------- face: 2048 x 1024 equirect, front (+z) at x = 512, equator y = 512, 5.69 px/deg ----------
const faceTex = (bad: boolean) => ctex("napface" + (bad ? "_bad" : ""), 2048, 1024, (g) => {
  const D = 2048 / 360, X = (lon: number) => 512 + lon * D, Y = (lat: number) => 512 - lat * D;
  g.fillStyle = SKIN; g.fillRect(0, 0, 2048, 1024);
  // soft cheek warmth
  for (const s of [-1, 1]) { const gr = g.createRadialGradient(X(s * 34), Y(-14), 0, X(s * 34), Y(-14), 70); gr.addColorStop(0, "rgba(240,140,140,0.25)"); gr.addColorStop(1, "rgba(240,140,140,0)"); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024); }
  // hair: back of the head + sideburns
  g.fillStyle = "#5b3424";
  g.beginPath(); g.moveTo(X(62), 0); g.lineTo(X(62), Y(30));
  for (let lon = 62; lon <= 298; lon += 6) g.lineTo(X(lon), Y(-8 - 10 * Math.sin(lon * 0.7) * Math.sin(((lon - 62) / 236) * Math.PI)));
  g.lineTo(X(298), Y(30)); g.lineTo(X(298), 0); g.closePath(); g.fill();
  g.beginPath(); g.rect(0, 0, X(-62) - 0 + 1, Y(-8)); g.fill(); // wrap part (lon > 298 == lon < -62)
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X(s * 58), Y(40)); g.lineTo(X(s * 70), Y(40)); g.lineTo(X(s * 70), Y(-6)); g.quadraticCurveTo(X(s * 62), Y(4), X(s * 58), Y(22)); g.closePath(); g.fill(); }
  g.lineJoin = "round"; g.lineCap = "round";
  // eyes
  for (const s of [-1, 1]) {
    const ex = X(s * 21.5), ey = Y(5);
    g.fillStyle = bad ? "#141014" : "#ffffff"; g.strokeStyle = INK; g.lineWidth = 8;
    g.beginPath(); g.ellipse(ex, ey, 54, 66, 0, 0, 6.283); g.fill(); g.stroke();
    if (!bad) {
      g.fillStyle = "#6c64cc"; g.beginPath(); g.arc(ex + s * 3, ey + 6, 37, 0, 6.283); g.fill();
      g.strokeStyle = "#3d3488"; g.lineWidth = 5; g.stroke();
      g.fillStyle = "#17111f"; g.beginPath(); g.arc(ex + s * 3, ey + 7, 19, 0, 6.283); g.fill();
      g.fillStyle = "#ffffff"; g.beginPath(); g.arc(ex - 10, ey - 8, 11, 0, 6.283); g.fill();
      g.beginPath(); g.arc(ex + 14, ey + 20, 5, 0, 6.283); g.fill();
    }
  }
  // nose
  g.strokeStyle = INK; g.lineWidth = 7;
  g.beginPath(); g.moveTo(X(4), Y(-6)); g.quadraticCurveTo(X(9), Y(-12), X(3), Y(-14)); g.stroke();
  // mouth: open "D" (shock)
  const mx = X(0), mt = Y(-18), mb = Y(-40), mw = 74;
  g.fillStyle = "#6e1d33"; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.moveTo(mx - mw, mt); g.quadraticCurveTo(mx, mt - 16, mx + mw, mt);
  g.bezierCurveTo(mx + mw * 0.9, mb - 10, mx + 40, mb + 8, mx, mb + 6); g.bezierCurveTo(mx - 40, mb + 8, mx - mw * 0.9, mb - 10, mx - mw, mt);
  g.closePath(); g.fill();
  g.save(); g.clip();
  g.fillStyle = "#f3f0f2"; g.fillRect(mx - mw, mt - 20, mw * 2, 34);              // upper teeth
  g.fillStyle = "#ef7f93"; g.beginPath(); g.ellipse(mx + 6, mb - 4, 62, 34, 0, 0, 6.283); g.fill(); // tongue
  g.restore();
  g.beginPath(); g.moveTo(mx - mw, mt); g.quadraticCurveTo(mx, mt - 16, mx + mw, mt);
  g.bezierCurveTo(mx + mw * 0.9, mb - 10, mx + 40, mb + 8, mx, mb + 6); g.bezierCurveTo(mx - 40, mb + 8, mx - mw * 0.9, mb - 10, mx - mw, mt); g.closePath(); g.stroke();
  // ears (small arcs at the sides)
  for (const s of [-1, 1]) { g.fillStyle = "#f2b79d"; g.beginPath(); g.ellipse(X(s * 86), Y(-2), 22, 40, 0, 0, 6.283); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
});

// ---------- coat: lathe uv (u around, front at u = 0.5; v by profile index) ----------
const COAT_Y0 = 0.3, COAT_Y1 = 1.1, COAT_N = 24;
const coatR = (y: number) => { const t = (y - COAT_Y0) / (COAT_Y1 - COAT_Y0); return 0.285 - 0.05 * t - 0.035 * Math.pow(Math.max(0, t - 0.82) / 0.18, 2); };
const coatProfile = () => {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i < COAT_N; i++) { const y = COAT_Y0 + ((COAT_Y1 - COAT_Y0) * i) / (COAT_N - 1); pts.push(new THREE.Vector2(coatR(y), y)); }
  pts.push(new THREE.Vector2(0.15, 1.125), new THREE.Vector2(0.06, 1.135), new THREE.Vector2(0.001, 1.14));
  return pts;
};
const NPTS = COAT_N + 3;
const coatV = (y: number) => (((y - COAT_Y0) / (COAT_Y1 - COAT_Y0)) * (COAT_N - 1)) / (NPTS - 1);
const coatTex = () => ctex("coat", 1024, 1024, (g, r) => {
  const Y = (y: number) => (1 - coatV(y)) * 1024, PX = 1024 / (2 * Math.PI * 0.26); // px per metre around
  g.fillStyle = NAVY; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(30,26,70,${0.05 + r() * 0.06})`; g.fillRect(r() * 1024, 0, 2 + r() * 6, 1024); }
  const cx = 512, top = Y(1.09), mid = Y(0.62), bot = Y(0.3);
  // shirt / waistcoat
  const w0 = 0.07 * PX, w1 = 0.1 * PX;
  g.fillStyle = "#efeaf3"; g.beginPath(); g.moveTo(cx - w0, top); g.lineTo(cx + w0, top); g.lineTo(cx + w1, mid); g.lineTo(cx - w1, mid); g.closePath(); g.fill();
  g.strokeStyle = "#b9b0cc"; g.lineWidth = 3; // jabot folds
  for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(cx - 14 + k * 7, top + 10); g.quadraticCurveTo(cx - 24 + k * 12, (top + mid) / 2, cx - 10 + k * 5, mid - 40); g.stroke(); }
  // breeches between the open flaps
  g.fillStyle = "#ece3d4"; g.beginPath(); g.moveTo(cx - w1, mid); g.lineTo(cx + w1, mid); g.lineTo(cx + w1 * 0.9, bot); g.lineTo(cx - w1 * 0.9, bot); g.closePath(); g.fill();
  g.strokeStyle = "#a99c88"; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, Y(0.52)); g.lineTo(cx, bot); g.stroke();
  // lapels + edges
  g.fillStyle = "#56549c";
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * w0, top); g.lineTo(cx + s * (w0 + 34), top + 30); g.lineTo(cx + s * (w1 + 22), mid - 80); g.lineTo(cx + s * w1, mid); g.closePath(); g.fill();
  }
  g.strokeStyle = INK; g.lineWidth = 6;
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * w0, top); g.lineTo(cx + s * w1, mid); g.lineTo(cx + s * w1 * 0.9, bot); g.stroke();
    g.lineWidth = 4; g.beginPath(); g.moveTo(cx + s * (w0 + 34), top + 30); g.lineTo(cx + s * (w1 + 22), mid - 80); g.lineTo(cx + s * w1, mid); g.stroke(); g.lineWidth = 6;
    for (let k = 0; k < 6; k++) { // buttons
      const y = top + 60 + k * ((mid - top - 60) / 6), x = cx + s * (w0 + (w1 - w0) * ((y - top) / (mid - top)) + 18);
      g.fillStyle = "#d9d2e6"; g.beginPath(); g.arc(x, y, 7, 0, 6.283); g.fill();
    }
    // pocket flap
    g.lineWidth = 4; g.beginPath(); g.moveTo(cx + s * 150, Y(0.6)); g.lineTo(cx + s * 230, Y(0.6)); g.stroke(); g.lineWidth = 6;
  }
  // collar band + back seam
  g.fillStyle = "#2c2a5a"; g.fillRect(0, Y(1.11), 1024, Y(1.06) - Y(1.11));
  g.fillStyle = "#efeaf3"; g.fillRect(cx - w0, Y(1.11), 2 * w0, Y(1.06) - Y(1.11));
  g.strokeStyle = "#24224a"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, Y(0.62)); g.lineTo(0, bot); g.stroke(); g.beginPath(); g.moveTo(1024, Y(0.62)); g.lineTo(1024, bot); g.stroke();
});

// ---------- bicorne ----------
const hatGeo = () => {
  const s = new THREE.Shape();
  const A = 0.53, B = 0.43, y0 = -0.07;
  s.moveTo(-A, y0);
  for (let i = 1; i <= 40; i++) { const a = Math.PI - (i / 40) * Math.PI; s.lineTo(A * Math.cos(a), y0 + B * Math.sin(a) * (0.75 + 0.25 * Math.sin(a))); }
  s.bezierCurveTo(0.34, 0.07, 0.16, 0.07, 0, 0.065);
  s.bezierCurveTo(-0.16, 0.07, -0.34, 0.07, -A, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.045, bevelSegments: 6, curveSegments: 24 });
  g.translate(0, 0, -0.15);
  g.computeVertexNormals();
  return g;
};

export class Napo {
  root = new THREE.Group(); body = new THREE.Group(); headG = new THREE.Group();
  private segs: THREE.Mesh[][] = []; private joints: THREE.Mesh[][] = [];
  constructor(bad = false) {
    const skin = toon(SKIN), navy = toon(NAVY), cream = toon("#efe6d8"), black = toon("#232030"), cuffM = toon("#f1ecf4");
    this.root.add(this.body);
    const coat = mesh(new THREE.LatheGeometry(coatProfile(), 56, Math.PI, Math.PI * 2), toon("#ffffff", coatTex()));
    this.body.add(coat);
    // head
    this.headG.position.set(0, 1.08, 0); this.body.add(this.headG);
    const hg = new THREE.SphereGeometry(1, 64, 48); hg.scale(HEAD.rx, HEAD.ry, HEAD.rz);
    this.headG.add(mesh(hg, toon("#ffffff", faceTex(bad)), 0, HEAD.cy, 0));
    this.headG.add(mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.12, 20), skin, 0, 0.02, 0));
    const hat = mesh(hatGeo(), toon("#1f1c28"), 0, HEAD.cy + 0.115, -0.01);
    hat.rotation.z = 0.04;
    this.headG.add(hat);
    const cock = new THREE.Group(); cock.position.set(-0.3, 0.2, 0.222); hat.add(cock);
    for (const [r, c, z] of [[0.062, "#d5372c", 0], [0.047, "#f5f1f3", 0.008], [0.032, "#2e4cab", 0.016]] as const) {
      const d = mesh(new THREE.CylinderGeometry(r, r, 0.02, 32), toon(c), 0, 0, z, false); d.rotation.x = Math.PI / 2; cock.add(d);
    }
    // limbs: arms (navy, cuff, fist) and legs (cream, shoe)
    const cylG = new THREE.CylinderGeometry(1, 1, 1, 18, 1, true);
    const add = (m: THREE.Material, r: number) => { const o = mesh(cylG, m); o.userData.r = r; this.body.add(o); return o; };
    const joint = (m: THREE.Material, rx: number, ry: number, rz: number) => { const o = ball(rx, ry, rz, m, 0, 0, 0, 20); this.body.add(o); return o; };
    for (let k = 0; k < 2; k++) { // arms
      this.segs.push([add(navy, 0.068), add(navy, 0.062), add(cuffM, 0.07)]);
      this.joints.push([joint(navy, 0.075, 0.075, 0.075), joint(navy, 0.066, 0.066, 0.066), joint(skin, 0.085, 0.09, 0.08)]);
    }
    for (let k = 0; k < 2; k++) { // legs
      this.segs.push([add(cream, 0.075), add(cream, 0.068), add(cream, 0.0)]);
      this.joints.push([joint(cream, 0.075, 0.075, 0.075), joint(cream, 0.07, 0.07, 0.07), joint(black, 0.075, 0.06, 0.13)]);
    }
  }
  pose(p: NapPose) {
    this.root.position.set(p.x, p.y + (p.bob ?? 0), p.z);
    this.root.rotation.set(0, p.yaw, 0);
    this.body.rotation.set(p.lean ?? 0, 0, p.roll ?? 0);
    this.headG.rotation.set(p.headPitch ?? 0, p.headYaw ?? 0, p.headRoll ?? 0, "YXZ");
    const limbs = [p.armR, p.armL, p.legR, p.legL];
    limbs.forEach((L, k) => {
      const [a, b, c] = L.map((v) => ({ x: v[0], y: v[1], z: v[2] }));
      const [s0, s1, s2] = this.segs[k], [j0, j1, j2] = this.joints[k];
      between(s0, a, b); s0.scale.x = s0.scale.z = s0.userData.r;
      if (k < 2) { // forearm stops short of the fist; cuff ring near the wrist
        const t = 0.72, w = { x: b.x + (c.x - b.x) * t, y: b.y + (c.y - b.y) * t, z: b.z + (c.z - b.z) * t };
        between(s1, b, w); s1.scale.x = s1.scale.z = s1.userData.r;
        const w2 = { x: b.x + (c.x - b.x) * 0.88, y: b.y + (c.y - b.y) * 0.88, z: b.z + (c.z - b.z) * 0.88 };
        between(s2, w, w2); s2.scale.x = s2.scale.z = s2.userData.r; s2.visible = true;
      } else {
        between(s1, b, c); s1.scale.x = s1.scale.z = s1.userData.r; s2.visible = false;
      }
      j0.position.set(a.x, a.y, a.z); j1.position.set(b.x, b.y, b.z);
      j2.position.set(c.x, c.y, c.z);
      if (k >= 2) { j2.position.y = Math.max(0.05, c.y); j2.position.z += 0.05; }
    });
  }
}

// ---------- poses (body-local, facing +z) ----------
export const PANIC = (t: number): Pick<NapPose, "armR" | "armL" | "legR" | "legL" | "bob"> => {
  const w = Math.sin(t * 18) * 0.012;
  return {
    armR: [[-0.235, 0.98, 0.02], [-0.42, 1.08 + w, 0.06], [-0.35, 1.35 + w, 0.1]],
    armL: [[0.235, 0.98, 0.02], [0.42, 1.08 - w, 0.06], [0.35, 1.35 - w, 0.1]],
    legR: [[-0.1, 0.42, 0], [-0.1, 0.24, 0.01], [-0.11, 0.05, 0.02]],
    legL: [[0.1, 0.42, 0], [0.1, 0.24, 0.01], [0.11, 0.05, 0.02]],
    bob: Math.abs(Math.sin(t * 9)) * 0.012,
  };
};
export const RUN = (ph: number, k = 1): Pick<NapPose, "armR" | "armL" | "legR" | "legL" | "bob"> => {
  const s = Math.sin(ph) * k, c = Math.cos(ph) * k;
  const leg = (x: number, q: number, qc: number): Limb => [[x, 0.42, 0], [x, 0.25 + 0.06 * Math.max(0, q), 0.13 * q + 0.05], [x, 0.06 + 0.12 * Math.max(0, -qc), 0.24 * q - 0.04 * Math.abs(q)]];
  const arm = (x: number, q: number): Limb => [[x, 0.98, 0], [x * 1.25, 0.8, -0.16 * q], [x * 1.1, 0.86 + 0.08 * q, 0.06 + 0.2 * q]];
  return { legR: leg(-0.1, s, c), legL: leg(0.1, -s, -c), armR: arm(-0.235, -s), armL: arm(0.235, s), bob: Math.abs(Math.sin(ph)) * 0.06 * k };
};
/** in the carriage door: one fist up by the face, the other gripping the frame */
export const DOOR = (t: number): Pick<NapPose, "armR" | "armL" | "legR" | "legL" | "bob"> => {
  const w = Math.sin(t * 14) * 0.02;
  return {
    armR: [[-0.235, 0.98, 0.02], [-0.42, 1.08, 0.08], [-0.46, 1.32 + w, -0.02]],
    armL: [[0.235, 0.98, 0.02], [0.38, 1.22, 0.12], [0.24, 1.5 + w, 0.2]],
    legR: [[-0.1, 0.42, 0], [-0.1, 0.24, 0.01], [-0.11, 0.05, 0.02]],
    legL: [[0.1, 0.42, 0], [0.1, 0.24, 0.01], [0.11, 0.05, 0.02]],
    bob: Math.abs(Math.sin(t * 7)) * 0.015,
  };
};

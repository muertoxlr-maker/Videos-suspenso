// Personas 3D toon con la misma construcción que Napoleón (../napoleon/napo.ts): cabeza grande con la cara pintada en
// textura equirectangular, torso de torno con textura (uniforme caqui o overol), brazos y piernas de tubo entre puntos.
// Tipos: soldado australiano (caqui, sombrero de ala doblada de un lado), oficial (con bigote y cinturón cruzado)
// y granjero (overol azul, camisa, sombrero de paja). Mira a +z; pies en y = 0.
import * as THREE from "three";
import { toon, ctex, between, ball, mesh } from "../napoleon/kit";
import type { Limb, NapPose } from "../napoleon/napo";
export type { Limb };

export type Kind = "soldado" | "oficial" | "granjero";
export type Cara = "serio" | "triste" | "grito" | "susto";
export type PersonPose = NapPose & { cara?: Cara };

const INK = "#22172a";
const HEAD = { rx: 0.25, ry: 0.29, rz: 0.24, cy: 0.27 };

const faceTex = (key: string, skin: string, hair: string, cara: Cara, bigote: boolean) => ctex(`cara_${key}_${cara}`, 2048, 1024, (g) => {
  const D = 2048 / 360, X = (lon: number) => 512 + lon * D, Y = (lat: number) => 512 - lat * D;
  g.fillStyle = skin; g.fillRect(0, 0, 2048, 1024);
  for (const s of [-1, 1]) { const gr = g.createRadialGradient(X(s * 34), Y(-14), 0, X(s * 34), Y(-14), 70); gr.addColorStop(0, "rgba(235,120,110,0.28)"); gr.addColorStop(1, "rgba(235,120,110,0)"); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024); }
  // pelo corto atrás y patillas
  g.fillStyle = hair;
  g.beginPath(); g.moveTo(X(60), 0); g.lineTo(X(60), Y(26)); for (let lon = 60; lon <= 300; lon += 6) g.lineTo(X(lon), Y(-4 - 8 * Math.sin(((lon - 60) / 240) * Math.PI))); g.lineTo(X(300), Y(26)); g.lineTo(X(300), 0); g.closePath(); g.fill();
  g.fillRect(0, 0, X(-60), Y(-4));
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X(s * 56), Y(38)); g.lineTo(X(s * 68), Y(38)); g.lineTo(X(s * 68), Y(0)); g.quadraticCurveTo(X(s * 60), Y(8), X(s * 56), Y(22)); g.closePath(); g.fill(); }
  g.lineJoin = "round"; g.lineCap = "round";
  // ojos
  const tri = cara === "triste", grande = cara === "grito" || cara === "susto";
  for (const s of [-1, 1]) {
    const ex = X(s * 21), ey = Y(6), rx = grande ? 50 : 42, ry = grande ? 62 : tri ? 40 : 50;
    g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 8;
    g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, 6.283); g.fill(); g.stroke();
    g.fillStyle = "#5a3e2a"; g.beginPath(); g.arc(ex + s * 2, ey + (tri ? 14 : 6), grande ? 26 : 28, 0, 6.283); g.fill();
    g.fillStyle = "#17111f"; g.beginPath(); g.arc(ex + s * 2, ey + (tri ? 15 : 7), 14, 0, 6.283); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(ex - 8, ey - 6, 8, 0, 6.283); g.fill();
    if (tri) { g.fillStyle = skin; g.beginPath(); g.ellipse(ex, ey - ry * 0.75, rx + 6, ry * 0.55, 0, 0, 6.283); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(ex - rx, ey - 4); g.quadraticCurveTo(ex, ey - 16, ex + rx, ey - 4); g.stroke(); }
    // cejas
    g.strokeStyle = hair; g.lineWidth = 16;
    g.beginPath();
    if (tri) { g.moveTo(ex - s * 40, Y(18)); g.lineTo(ex + s * 36, Y(24)); }
    else if (cara === "serio") { g.moveTo(ex - s * 44, Y(18)); g.lineTo(ex + s * 40, Y(22)); }
    else { g.moveTo(ex - s * 40, Y(26)); g.quadraticCurveTo(ex, Y(32), ex + s * 40, Y(26)); }
    g.stroke();
  }
  // nariz
  g.strokeStyle = INK; g.lineWidth = 7;
  g.beginPath(); g.moveTo(X(3), Y(-4)); g.quadraticCurveTo(X(9), Y(-11), X(2), Y(-13)); g.stroke();
  // bigote
  if (bigote) {
    g.fillStyle = hair;
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X(0), Y(-15)); g.quadraticCurveTo(X(s * 14), Y(-12), X(s * 26), Y(-20)); g.quadraticCurveTo(X(s * 16), Y(-22), X(0), Y(-20)); g.closePath(); g.fill(); }
  }
  // boca
  const mx = X(0), my = Y(bigote ? -26 : -22);
  g.strokeStyle = INK; g.lineWidth = 8;
  if (cara === "grito" || cara === "susto") {
    g.fillStyle = "#6e1d33"; g.beginPath(); g.ellipse(mx, my - 8, cara === "grito" ? 46 : 26, cara === "grito" ? 34 : 24, 0, 0, 6.283); g.fill(); g.stroke();
    g.fillStyle = "#ef7f93"; g.beginPath(); g.ellipse(mx, my + 6, 24, 12, 0, 0, 6.283); g.fill();
  } else if (tri) {
    g.beginPath(); g.moveTo(mx - 34, my + 6); g.quadraticCurveTo(mx, my - 14, mx + 34, my + 6); g.stroke();
  } else {
    g.beginPath(); g.moveTo(mx - 34, my); g.lineTo(mx + 34, my - 2); g.stroke();
  }
  for (const s of [-1, 1]) { g.fillStyle = "#e8a88c"; g.beginPath(); g.ellipse(X(s * 86), Y(-2), 22, 40, 0, 0, 6.283); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
});

// ---------- torso (torno) ----------
const Y0 = 0.3, Y1 = 1.1, NN = 24;
const R = (y: number) => { const t = (y - Y0) / (Y1 - Y0); return 0.27 - 0.04 * t - 0.035 * Math.pow(Math.max(0, t - 0.82) / 0.18, 2); };
const profile = () => {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i < NN; i++) { const y = Y0 + ((Y1 - Y0) * i) / (NN - 1); pts.push(new THREE.Vector2(R(y), y)); }
  pts.push(new THREE.Vector2(0.15, 1.125), new THREE.Vector2(0.06, 1.135), new THREE.Vector2(0.001, 1.14));
  return pts;
};
const NP = NN + 3;
const V = (y: number) => (((y - Y0) / (Y1 - Y0)) * (NN - 1)) / (NP - 1);
const torsoTex = (kind: Kind) => ctex("torso_" + kind, 1024, 1024, (g, r) => {
  const Y = (y: number) => (1 - V(y)) * 1024, cx = 512;
  if (kind === "granjero") {
    g.fillStyle = "#f2ead8"; g.fillRect(0, 0, 1024, 1024);                  // camisa
    for (let i = 0; i < 12; i++) { g.fillStyle = "rgba(200,70,60,0.35)"; g.fillRect(i * 90, 0, 14, 1024); g.fillRect(0, i * 90, 1024, 14); }
    g.fillStyle = "#3e6aa8"; g.fillRect(0, Y(0.66), 1024, 1024);            // overol (pantalón)
    g.fillRect(cx - 120, Y(0.95), 240, Y(0.66) - Y(0.95));                  // peto
    for (const s of [-1, 1]) { g.fillRect(cx + s * 120 - 20, Y(1.1), 40, Y(0.95) - Y(1.1)); g.fillRect(cx + s * 300 - 22, Y(1.1), 44, Y(0.66) - Y(1.1)); } // tirantes
    g.fillStyle = "#e8c24a"; for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 100, Y(0.93), 12, 0, 6.283); g.fill(); }
    g.strokeStyle = "#2c4c80"; g.lineWidth = 5; g.strokeRect(cx - 60, Y(0.88), 120, 70);
    return;
  }
  // uniforme caqui
  g.fillStyle = "#b8a072"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(90,70,40,${0.04 + r() * 0.05})`; g.fillRect(r() * 1024, 0, 2 + r() * 6, 1024); }
  g.fillStyle = "#a08a5e"; g.fillRect(0, Y(0.58), 1024, 1024);              // pantalón un poco más oscuro
  g.fillStyle = "#6a4a2a"; g.fillRect(0, Y(0.66), 1024, Y(0.6) - Y(0.66)); // cinturón
  g.fillStyle = "#d8b24a"; g.fillRect(cx - 24, Y(0.66), 48, Y(0.6) - Y(0.66));
  g.strokeStyle = "#7c6640"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(cx, Y(1.08)); g.lineTo(cx, Y(0.66)); g.stroke();  // botonadura
  for (let k = 0; k < 4; k++) { g.fillStyle = "#e0c060"; g.beginPath(); g.arc(cx + 14, Y(1.02 - k * 0.1), 9, 0, 6.283); g.fill(); }
  for (const s of [-1, 1]) {                                                 // bolsillos de pecho
    g.strokeStyle = "#7c6640"; g.lineWidth = 6; g.strokeRect(cx + s * 120 - 55, Y(0.98), 110, 90);
    g.fillStyle = "#a89262"; g.fillRect(cx + s * 120 - 58, Y(1.0), 116, 30);
  }
  g.fillStyle = "#c9b182"; g.fillRect(0, Y(1.12), 1024, Y(1.07) - Y(1.12)); // cuello
  if (kind === "oficial") { // cinturón cruzado (Sam Browne)
    g.strokeStyle = "#5a3a1e"; g.lineWidth = 34; g.beginPath(); g.moveTo(cx - 200, Y(1.08)); g.lineTo(cx + 180, Y(0.64)); g.stroke();
    g.fillStyle = "#c8323a"; g.fillRect(cx - 200, Y(1.06), 60, 40);           // insignias rojas
    g.fillRect(cx + 140, Y(1.06), 60, 40);
  }
});

// ---------- sombreros ----------
/** sombrero australiano (slouch hat): copa redonda con banda y ala ancha con un lado doblado hacia arriba */
export const slouchHat = () => {
  const g = new THREE.Group(), felt = toon("#a08458"), band = toon("#5a4430");
  const brim = new THREE.CylinderGeometry(0.42, 0.42, 0.025, 40, 1); // ala
  const pos = brim.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) { // doblar el lado izquierdo (x<0) hacia arriba
    const x = pos.getX(i), z = pos.getZ(i), d = Math.hypot(x, z);
    if (x < -0.12 && d > 0.24) pos.setY(i, pos.getY(i) + (-x - 0.12) * 1.3 * ((d - 0.24) / 0.18));
    else pos.setY(i, pos.getY(i) - 0.04 * Math.max(0, d - 0.26) / 0.16); // el resto cae un poco
  }
  brim.computeVertexNormals();
  g.add(mesh(brim, felt));
  g.add(mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.22, 28), felt, 0, 0.11, 0));
  g.add(mesh(new THREE.SphereGeometry(0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), felt, 0, 0.21, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.255, 0.258, 0.06, 28), band, 0, 0.04, 0));
  // sol naciente de bronce en el lado doblado
  g.add(ball(0.04, 0.04, 0.015, toon("#d8b24a"), -0.33, 0.17, 0.0));
  return g;
};
const strawHat = () => {
  const g = new THREE.Group(), straw = toon("#ecc65a"), band = toon("#c8402e");
  g.add(mesh(new THREE.CylinderGeometry(0.48, 0.5, 0.03, 40), straw));
  g.add(mesh(new THREE.CylinderGeometry(0.19, 0.23, 0.2, 28), straw, 0, 0.11, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.235, 0.24, 0.05, 28), band, 0, 0.04, 0));
  return g;
};

export class Person {
  root = new THREE.Group(); body = new THREE.Group(); headG = new THREE.Group(); hat: THREE.Group;
  private segs: THREE.Mesh[][] = []; private joints: THREE.Mesh[][] = []; private headMesh: THREE.Mesh;
  private faces: Record<string, THREE.Material> = {};
  constructor(public kind: Kind, key: string, skin = "#f2c4a2", hair = "#5a3424") {
    const skinM = toon(skin), pants = toon(kind === "granjero" ? "#3e6aa8" : "#a08a5e"), sleeve = toon(kind === "granjero" ? "#f2ead8" : "#b8a072");
    const boot = toon(kind === "granjero" ? "#6a4428" : "#4a3220");
    this.root.add(this.body);
    this.body.add(mesh(new THREE.LatheGeometry(profile(), 56, Math.PI, Math.PI * 2), toon("#ffffff", torsoTex(kind))));
    this.headG.position.set(0, 1.08, 0); this.body.add(this.headG);
    const hg = new THREE.SphereGeometry(1, 64, 48); hg.scale(HEAD.rx, HEAD.ry, HEAD.rz);
    for (const c of ["serio", "triste", "grito", "susto"] as Cara[]) this.faces[c] = toon("#ffffff", faceTex(key, skin, hair, c, kind === "oficial"));
    this.headMesh = mesh(hg, this.faces.serio, 0, HEAD.cy, 0); this.headG.add(this.headMesh);
    this.headG.add(mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.12, 20), skinM, 0, 0.02, 0));
    this.hat = kind === "granjero" ? strawHat() : slouchHat();
    this.hat.position.set(0, HEAD.cy + 0.17, 0); this.hat.rotation.z = 0.04; this.headG.add(this.hat);
    const cylG = new THREE.CylinderGeometry(1, 1, 1, 18, 1, true);
    const add = (m: THREE.Material, r: number) => { const o = mesh(cylG, m); o.userData.r = r; this.body.add(o); return o; };
    const joint = (m: THREE.Material, rx: number, ry: number, rz: number) => { const o = ball(rx, ry, rz, m, 0, 0, 0, 20); this.body.add(o); return o; };
    for (let k = 0; k < 2; k++) {
      this.segs.push([add(sleeve, 0.066), add(sleeve, 0.06), add(sleeve, 0.064)]);
      this.joints.push([joint(sleeve, 0.072, 0.072, 0.072), joint(sleeve, 0.064, 0.064, 0.064), joint(skinM, 0.08, 0.085, 0.075)]);
    }
    for (let k = 0; k < 2; k++) {
      this.segs.push([add(pants, 0.075), add(kind === "granjero" ? pants : toon("#8a7650"), 0.068), add(pants, 0.0)]);
      this.joints.push([joint(pants, 0.075, 0.075, 0.075), joint(pants, 0.07, 0.07, 0.07), joint(boot, 0.078, 0.065, 0.135)]);
    }
  }
  /** suelta el sombrero del grupo de la cabeza para animarlo aparte (se vuela) */
  detachHat(parent: THREE.Object3D) { parent.add(this.hat); }
  pose(p: PersonPose) {
    this.root.position.set(p.x, p.y + (p.bob ?? 0), p.z);
    this.root.rotation.set(0, p.yaw, 0);
    this.body.rotation.set(p.lean ?? 0, 0, p.roll ?? 0);
    this.headG.rotation.set(p.headPitch ?? 0, p.headYaw ?? 0, p.headRoll ?? 0, "YXZ");
    this.headMesh.material = this.faces[p.cara ?? "serio"];
    [p.armR, p.armL, p.legR, p.legL].forEach((L, k) => {
      const [a, b, c] = L.map((v) => ({ x: v[0], y: v[1], z: v[2] }));
      const [s0, s1, s2] = this.segs[k], [j0, j1, j2] = this.joints[k];
      between(s0, a, b); s0.scale.x = s0.scale.z = s0.userData.r;
      if (k < 2) {
        const w = { x: b.x + (c.x - b.x) * 0.8, y: b.y + (c.y - b.y) * 0.8, z: b.z + (c.z - b.z) * 0.8 };
        between(s1, b, w); s1.scale.x = s1.scale.z = s1.userData.r; s2.visible = false;
      } else { between(s1, b, c); s1.scale.x = s1.scale.z = s1.userData.r; s2.visible = false; }
      j0.position.set(a.x, a.y, a.z); j1.position.set(b.x, b.y, b.z); j2.position.set(c.x, c.y, c.z);
      if (k >= 2) { j2.position.y = Math.max(0.05, c.y); j2.position.z += 0.05; }
    });
  }
}

// ---------- poses ----------
type P4 = Pick<NapPose, "armR" | "armL" | "legR" | "legL" | "bob">;
const LEGS = (): Pick<NapPose, "legR" | "legL"> => ({
  legR: [[-0.1, 0.42, 0], [-0.1, 0.24, 0.01], [-0.11, 0.05, 0.02]],
  legL: [[0.1, 0.42, 0], [0.1, 0.24, 0.01], [0.11, 0.05, 0.02]],
});
/** brazos arriba, desesperado (agitándolos) */
export const ARRIBA = (t: number): P4 => {
  const w = Math.sin(t * 16) * 0.05;
  return { armR: [[-0.225, 0.98, 0.02], [-0.42, 1.18 + w, 0.06], [-0.4, 1.45 + w, 0.1]], armL: [[0.225, 0.98, 0.02], [0.42, 1.18 - w, 0.06], [0.4, 1.45 - w, 0.1]], ...LEGS(), bob: Math.abs(Math.sin(t * 8)) * 0.015 };
};
/** de pie, brazos a los lados */
export const FIRME = (): P4 => ({ armR: [[-0.225, 0.98, 0.02], [-0.27, 0.72, 0.02], [-0.27, 0.5, 0.06]], armL: [[0.225, 0.98, 0.02], [0.27, 0.72, 0.02], [0.27, 0.5, 0.06]], ...LEGS() });
/** señala hacia adelante con el brazo derecho */
export const SENALA = (t: number): P4 => ({ armR: [[-0.225, 0.98, 0.02], [-0.3, 1.08, 0.3], [-0.32, 1.18, 0.62 + 0.02 * Math.sin(t * 6)]], armL: [[0.225, 0.98, 0.02], [0.3, 0.75, 0.08], [0.18, 0.62, 0.18]], ...LEGS() });
/** agachado trabajando con algo enfrente (manos a la altura h) */
export const MANOS = (h: number, t: number, z = 0.42): P4 => {
  const w = Math.sin(t * 9) * 0.03;
  return {
    armR: [[-0.225, 0.98, 0.02], [-0.3, 0.86, 0.22], [-0.12, h + w, z]], armL: [[0.225, 0.98, 0.02], [0.3, 0.86, 0.22], [0.12, h - w, z]],
    legR: [[-0.12, 0.42, 0], [-0.14, 0.25, 0.16], [-0.12, 0.05, -0.02]], legL: [[0.12, 0.42, 0], [0.14, 0.25, 0.16], [0.12, 0.05, -0.02]],
  };
};
/** caminando cargando algo al hombro (brazos arriba al frente) */
export const CARGA = (ph: number): P4 => {
  const s = Math.sin(ph), c = Math.cos(ph);
  const leg = (x: number, q: number, qc: number): Limb => [[x, 0.42, 0], [x, 0.25 + 0.03 * Math.max(0, q), 0.08 * q + 0.03], [x, 0.06 + 0.06 * Math.max(0, -qc), 0.16 * q]];
  return {
    armR: [[-0.225, 0.98, 0.02], [-0.3, 1.12, 0.12], [-0.2, 1.32, 0.12]], armL: [[0.225, 0.98, 0.02], [0.3, 1.12, 0.12], [0.2, 1.32, 0.12]],
    legR: leg(-0.1, s, c), legL: leg(0.1, -s, -c), bob: Math.abs(s) * 0.025,
  };
};
/** sentado en la caja del camión, agarrado de la ametralladora */
export const SENTADO = (t: number): P4 => {
  const w = Math.sin(t * 20) * 0.02;
  return {
    armR: [[-0.225, 0.98, 0.02], [-0.3, 0.86, 0.26], [-0.12, 0.86 + w, 0.48]], armL: [[0.225, 0.98, 0.02], [0.3, 0.86, 0.26], [0.12, 0.86 - w, 0.48]],
    legR: [[-0.11, 0.42, 0], [-0.13, 0.38, 0.38], [-0.12, 0.05, 0.42]], legL: [[0.11, 0.42, 0], [0.13, 0.38, 0.38], [0.12, 0.05, 0.42]],
  };
};

// CJ en 3D toon con la construcción del kit (../emus/person.ts): cabeza grande con la cara pintada en textura
// equirectangular, torso de torno con textura, brazos y piernas de tubo entre puntos. Mira a +z; pies en y = 0.
// CJ adulto: piel morena, cabeza rapada, cejas gruesas, labio superior marcado y bigote FINO justo arriba del labio,
// camiseta blanca sin mangas, jeans azules y tenis blancos. Bebé CJ: cabezón, mameluco, cejas de enojado.
import * as THREE from "three";
import { toon, ctex, between, ball, mesh } from "../napoleon/kit";
import type { Limb, NapPose } from "../napoleon/napo";

export type Cara = "serio" | "sonrisa" | "triste" | "enojo";
export type CJPose = NapPose & { cara?: Cara };

const INK = "#1d1418";
export const PIEL = "#8a5634", PELO = "#1e1512";
const HEAD = { rx: 0.245, ry: 0.29, rz: 0.245, cy: 0.27 };

/** cara: 2048x1024, frente (+z) en x = 512, ecuador en y = 512 */
const faceTex = (key: string, cara: Cara, bebe: boolean) => ctex(`cj_${key}_${cara}`, 2048, 1024, (g, r) => {
  const D = 2048 / 360, X = (lon: number) => 512 + lon * D, Y = (lat: number) => 512 - lat * D;
  g.fillStyle = PIEL; g.fillRect(0, 0, 2048, 1024);
  // luz cálida en mejillas y frente, sombra bajo la barbilla
  for (const [lx, ly, rr, c] of [[-30, -10, 90, "rgba(190,110,80,0.25)"], [30, -10, 90, "rgba(190,110,80,0.25)"], [0, 24, 120, "rgba(170,110,70,0.18)"]] as [number, number, number, string][]) {
    const gr = g.createRadialGradient(X(lx), Y(ly), 0, X(lx), Y(ly), rr); gr.addColorStop(0, c); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  }
  // pelo: rapado (puntitos oscuros sobre la piel) arriba de la frente y atrás; el bebé, un rizo arriba
  const hairLine = (lon: number) => { const a = Math.abs(((lon + 180) % 360 + 360) % 360 - 180); return a < 50 ? 30 + 3 * Math.cos(a * 0.06) : a < 80 ? 30 - (a - 50) * 0.9 : 3 - (a - 80) * 0.06; };
  if (!bebe) {
    g.fillStyle = "rgba(30,21,18,0.78)";
    g.beginPath(); g.moveTo(0, 0);
    for (let x = 0; x <= 2048; x += 8) { const lon = x / D - 90; g.lineTo(x, Y(hairLine(lon))); }
    g.lineTo(2048, 0); g.closePath(); g.fill();
    for (let i = 0; i < 9000; i++) { // textura de rapado
      const x = r() * 2048, lon = x / D - 90, yl = Y(hairLine(lon)), y = r() * yl;
      g.fillStyle = r() < 0.5 ? "rgba(10,8,8,0.5)" : "rgba(90,60,50,0.35)"; g.fillRect(x, y, 3, 3);
    }
  } else {
    g.strokeStyle = PELO; g.lineWidth = 14; g.lineCap = "round";
    g.beginPath(); g.moveTo(X(-4), Y(62)); g.bezierCurveTo(X(-14), Y(52), X(7), Y(44), X(8), Y(52)); g.stroke();
  }
  g.lineJoin = "round"; g.lineCap = "round";
  // ojos
  const tri = cara === "triste", eno = cara === "enojo" || bebe, pesado = eno || cara === "serio";
  for (const s of [-1, 1]) {
    const ex = X(s * 21), ey = Y(6), rx = bebe ? 54 : 46, ry = bebe ? 62 : tri ? 40 : 50;
    g.fillStyle = "#fbf6ee"; g.strokeStyle = INK; g.lineWidth = 8;
    g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, 6.283); g.fill(); g.stroke();
    g.fillStyle = "#4a2c1c"; g.beginPath(); g.arc(ex + s * 2, ey + (tri ? 12 : 5), bebe ? 30 : 25, 0, 6.283); g.fill();
    g.fillStyle = "#120c0c"; g.beginPath(); g.arc(ex + s * 2, ey + (tri ? 13 : 6), bebe ? 15 : 12, 0, 6.283); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(ex - 8, ey - 8, bebe ? 10 : 7, 0, 6.283); g.fill();
    // párpado de arriba (mirada seria): piel que tapa un poco el ojo
    g.fillStyle = PIEL; g.beginPath(); g.ellipse(ex, ey - ry * (pesado ? 0.92 : 0.98), rx + 6, ry * (pesado ? 0.45 : 0.3), s * (eno ? -0.18 : 0), 0, 6.283); g.fill();
    g.strokeStyle = INK; g.lineWidth = 7; g.beginPath();
    g.moveTo(ex - rx, ey - ry * (pesado ? 0.42 : 0.62) - s * (eno ? -10 : 0)); g.quadraticCurveTo(ex, ey - ry * (pesado ? 0.55 : 0.75), ex + rx, ey - ry * (pesado ? 0.42 : 0.62) + s * (eno ? -10 : 0)); g.stroke();
    if (!bebe) { g.strokeStyle = "rgba(60,30,20,0.6)"; g.lineWidth = 5; g.beginPath(); g.moveTo(ex - rx * 0.8, ey + ry * 0.75); g.quadraticCurveTo(ex, ey + ry * 1.05, ex + rx * 0.8, ey + ry * 0.75); g.stroke(); }
    // cejas gruesas
    g.strokeStyle = PELO; g.lineWidth = bebe ? 14 : 20; g.beginPath();
    if (tri) { g.moveTo(ex - s * 38, Y(26)); g.lineTo(ex + s * 36, Y(18)); }
    else if (eno) { g.moveTo(ex - s * 40, Y(15)); g.lineTo(ex + s * 38, Y(27)); }
    else { g.moveTo(ex - s * 44, Y(17)); g.quadraticCurveTo(ex, Y(22), ex + s * 42, Y(21)); }
    g.stroke();
  }
  // nariz ancha: puente corto y dos aletas
  g.strokeStyle = "#5a321e"; g.lineWidth = 7;
  g.beginPath(); g.moveTo(X(-3), Y(-3)); g.quadraticCurveTo(X(-7), Y(-10), X(-9), Y(-13)); g.stroke();
  g.fillStyle = "rgba(90,50,30,0.55)"; g.beginPath(); g.ellipse(X(0), Y(-13), bebe ? 36 : 46, 18, 0, 0, 6.283); g.fill();
  g.fillStyle = "#3a1e14"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(X(s * 4.5), Y(-14), 9, 6, s * 0.3, 0, 6.283); g.fill(); }
  // boca: labio superior grueso (más oscuro) + bigote fino justo arriba
  const my = Y(bebe ? -24 : -25);
  if (!bebe) {
    g.strokeStyle = PELO; g.lineWidth = 7; // bigote fino, una línea delgada arriba del labio
    g.beginPath(); g.moveTo(X(-15), Y(-19)); g.quadraticCurveTo(X(0), Y(-17), X(15), Y(-19)); g.stroke();
  }
  if (cara === "sonrisa") {
    g.fillStyle = "#fbf6ee"; g.strokeStyle = INK; g.lineWidth = 7;
    g.beginPath(); g.moveTo(X(-16), my - 6); g.quadraticCurveTo(X(0), my + 34, X(16), my - 6); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#6a3022"; g.beginPath(); g.moveTo(X(-17), my - 8); g.quadraticCurveTo(X(0), my - 24, X(17), my - 8); g.quadraticCurveTo(X(0), my - 2, X(-17), my - 8); g.fill();
  } else {
    const bend = tri ? 10 : eno ? 6 : 0;
    g.fillStyle = "#6a3022"; // labio superior
    g.beginPath(); g.moveTo(X(-16), my + bend); g.quadraticCurveTo(X(-7), my - 22, X(0), my - 15); g.quadraticCurveTo(X(7), my - 22, X(16), my + bend); g.quadraticCurveTo(X(0), my - 2, X(-16), my + bend); g.fill();
    g.fillStyle = "#7c3a2a"; // labio inferior
    g.beginPath(); g.moveTo(X(-17), my + bend); g.quadraticCurveTo(X(0), my + 24 - bend, X(17), my + bend); g.quadraticCurveTo(X(0), my + 3, X(-17), my + bend); g.fill();
    g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(X(-16), my + bend); g.quadraticCurveTo(X(0), my - 1, X(16), my + bend); g.stroke();
  }
  // orejas
  for (const s of [-1, 1]) { g.fillStyle = "#7a4a2c"; g.beginPath(); g.ellipse(X(s * 86), Y(-2), 22, 40, 0, 0, 6.283); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
});

// ---------- torso (torno) ----------
const Y0 = 0.36, Y1 = 1.1, NN = 24;
const R = (y: number) => { const t = (y - Y0) / (Y1 - Y0); return 0.21 + 0.07 * Math.min(1, t / 0.45) - 0.02 * t + 0.015 * Math.sin(t * 3.1) - 0.04 * Math.pow(Math.max(0, t - 0.8) / 0.2, 2); };
const profile = () => {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i < NN; i++) { const y = Y0 + ((Y1 - Y0) * i) / (NN - 1); pts.push(new THREE.Vector2(R(y), y)); }
  pts.push(new THREE.Vector2(0.15, 1.125), new THREE.Vector2(0.06, 1.135), new THREE.Vector2(0.001, 1.14));
  return pts;
};
const NP = NN + 3;
const V = (y: number) => (((y - Y0) / (Y1 - Y0)) * (NN - 1)) / (NP - 1);
const torsoTex = () => ctex("cj_torso", 1024, 1024, (g, r) => {
  const Y = (y: number) => (1 - V(y)) * 1024, cx = 512;
  g.fillStyle = PIEL; g.fillRect(0, 0, 1024, 1024);
  // camiseta blanca sin mangas (tank top): escote en U y tirantes
  g.fillStyle = "#f4f1ea";
  g.beginPath(); g.moveTo(0, Y(0.6));
  g.lineTo(0, Y(1.0)); g.lineTo(80, Y(1.13)); g.lineTo(230, Y(1.13)); g.lineTo(330, Y(0.98)); // espalda / sisa
  g.quadraticCurveTo(cx - 190, Y(1.12), cx - 150, Y(1.13)); g.lineTo(cx - 95, Y(1.13));
  g.quadraticCurveTo(cx, Y(0.9), cx + 95, Y(1.13)); g.lineTo(cx + 150, Y(1.13)); g.quadraticCurveTo(cx + 190, Y(1.12), 1024 - 330, Y(0.98));
  g.lineTo(1024 - 230, Y(1.13)); g.lineTo(1024 - 80, Y(1.13)); g.lineTo(1024, Y(1.0)); g.lineTo(1024, Y(0.6)); g.closePath(); g.fill();
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(150,150,160,${0.03 + r() * 0.05})`; g.fillRect(r() * 1024, Y(1.1) + r() * (Y(0.6) - Y(1.1)), 2, 6 + r() * 20); } // tejido
  g.strokeStyle = "rgba(160,160,170,0.6)"; g.lineWidth = 6; // pliegues
  for (const x of [cx - 120, cx + 70, cx + 160]) { g.beginPath(); g.moveTo(x, Y(0.78)); g.quadraticCurveTo(x + 20, Y(0.72), x + 6, Y(0.64)); g.stroke(); }
  // jeans
  g.fillStyle = "#3f64a0"; g.fillRect(0, Y(0.62), 1024, 1024);
  for (let i = 0; i < 1600; i++) { g.fillStyle = r() < 0.5 ? "rgba(30,50,90,0.25)" : "rgba(140,170,210,0.2)"; g.fillRect(r() * 1024, Y(0.62) + r() * 400, 2, 2 + r() * 5); }
  g.fillStyle = "#2c4a7e"; g.fillRect(0, Y(0.62), 1024, 26); // pretina
  g.fillStyle = "#c8a060"; g.fillRect(cx - 14, Y(0.62) + 4, 28, 18);   // botón
  g.strokeStyle = "#e0b060"; g.lineWidth = 3; g.setLineDash([10, 8]);  // costura dorada
  g.beginPath(); g.moveTo(cx + 20, Y(0.6)); g.quadraticCurveTo(cx + 30, Y(0.45), cx, Y(0.36)); g.stroke(); g.setLineDash([]);
});
const babyTex = () => ctex("cj_mameluco", 512, 512, (g, r) => {
  g.fillStyle = "#9cc8e8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(255,255,255,0.6)"; const x = r() * 512, y = r() * 512; g.beginPath(); g.arc(x, y, 6, 0, 6.283); g.fill(); }
});

export class CJ {
  root = new THREE.Group(); body = new THREE.Group(); headG = new THREE.Group();
  private segs: THREE.Mesh[][] = []; private joints: THREE.Mesh[][] = []; private headMesh: THREE.Mesh;
  private faces: Record<string, THREE.Material> = {};
  constructor() {
    const skin = toon(PIEL), jeans = toon("#3f64a0"), shoe = toon("#f2f0ea");
    this.root.add(this.body);
    this.body.add(mesh(new THREE.LatheGeometry(profile(), 56, Math.PI, Math.PI * 2), toon("#ffffff", torsoTex())));
    this.headG.position.set(0, 1.08, 0); this.body.add(this.headG);
    const hg = new THREE.SphereGeometry(1, 64, 48); hg.scale(HEAD.rx, HEAD.ry, HEAD.rz);
    for (const c of ["serio", "sonrisa", "triste", "enojo"] as Cara[]) this.faces[c] = toon("#ffffff", faceTex("a", c, false));
    this.headMesh = mesh(hg, this.faces.serio, 0, HEAD.cy, 0); this.headG.add(this.headMesh);
    this.headG.add(mesh(new THREE.CylinderGeometry(0.105, 0.12, 0.14, 20), skin, 0, 0.02, 0));
    const cylG = new THREE.CylinderGeometry(1, 1, 1, 18, 1, true);
    const add = (m: THREE.Material, r: number) => { const o = mesh(cylG, m); o.userData.r = r; this.body.add(o); return o; };
    const joint = (m: THREE.Material, rx: number, ry: number, rz: number) => { const o = ball(rx, ry, rz, m, 0, 0, 0, 20); this.body.add(o); return o; };
    for (let k = 0; k < 2; k++) { // brazos descubiertos, fuertes
      this.segs.push([add(skin, 0.074), add(skin, 0.062), add(skin, 0)]);
      this.joints.push([joint(skin, 0.085, 0.085, 0.085), joint(skin, 0.066, 0.066, 0.066), joint(skin, 0.08, 0.085, 0.075)]);
    }
    for (let k = 0; k < 2; k++) { // jeans holgados y tenis blancos
      this.segs.push([add(jeans, 0.088), add(jeans, 0.082), add(jeans, 0)]);
      this.joints.push([joint(jeans, 0.088, 0.088, 0.088), joint(jeans, 0.084, 0.084, 0.084), joint(shoe, 0.085, 0.07, 0.145)]);
    }
  }
  pose(p: CJPose) {
    this.root.position.set(p.x, p.y + (p.bob ?? 0), p.z);
    this.root.rotation.set(0, p.yaw, 0);
    this.body.rotation.set(p.lean ?? 0, 0, p.roll ?? 0);
    this.headG.rotation.set(p.headPitch ?? 0, p.headYaw ?? 0, p.headRoll ?? 0, "YXZ");
    this.headMesh.material = this.faces[p.cara ?? "serio"];
    [p.armR, p.armL, p.legR, p.legL].forEach((L, k) => {
      const [a, b, c] = L.map((v) => ({ x: v[0], y: v[1], z: v[2] }));
      const [s0, s1, s2] = this.segs[k], [j0, j1, j2] = this.joints[k]; s2.visible = false;
      between(s0, a, b); s0.scale.x = s0.scale.z = s0.userData.r;
      const w = k < 2 ? { x: b.x + (c.x - b.x) * 0.82, y: b.y + (c.y - b.y) * 0.82, z: b.z + (c.z - b.z) * 0.82 } : c;
      between(s1, b, w); s1.scale.x = s1.scale.z = s1.userData.r;
      j0.position.set(a.x, a.y, a.z); j1.position.set(b.x, b.y, b.z); j2.position.set(c.x, c.y, c.z);
      if (k >= 2) { j2.position.y = Math.max(0.06, c.y); j2.position.z += 0.05; }
    });
  }
}

/** bebé CJ sentado (cabezón, mameluco azul claro); pies en y = 0, mira a +z */
export class Bebe {
  root = new THREE.Group(); headG = new THREE.Group(); private headMesh: THREE.Mesh; private faces: Record<string, THREE.Material> = {};
  armR = new THREE.Group(); armL = new THREE.Group();
  constructor() {
    const skin = toon(PIEL), suit = toon("#ffffff", babyTex());
    this.root.add(ball(0.17, 0.16, 0.15, suit, 0, 0.16, 0));          // cuerpo sentado
    for (const s of [-1, 1]) {
      this.root.add(ball(0.065, 0.06, 0.12, suit, s * 0.08, 0.06, 0.1)); // piernitas
      this.root.add(ball(0.05, 0.045, 0.06, skin, s * 0.08, 0.06, 0.22)); // pies
      const arm = s < 0 ? this.armR : this.armL;
      arm.position.set(s * 0.15, 0.24, 0.02); arm.add(ball(0.05, 0.1, 0.05, suit, 0, -0.06, 0)); arm.add(ball(0.045, 0.045, 0.045, skin, 0, -0.15, 0.02));
      this.root.add(arm);
    }
    this.headG.position.set(0, 0.3, 0); this.root.add(this.headG);
    const hg = new THREE.SphereGeometry(1, 64, 48); hg.scale(0.2, 0.21, 0.19);
    for (const c of ["serio", "enojo", "sonrisa", "triste"] as Cara[]) this.faces[c] = toon("#ffffff", faceTex("b", c, true));
    this.headMesh = mesh(hg, this.faces.enojo, 0, 0.17, 0); this.headG.add(this.headMesh);
  }
  pose(x: number, y: number, z: number, yaw: number, t: number, cara: Cara = "enojo") {
    this.root.position.set(x, y, z); this.root.rotation.y = yaw;
    this.headMesh.material = this.faces[cara];
    this.headG.rotation.set(0.05 * Math.sin(t * 2), 0.12 * Math.sin(t * 1.3), 0.04 * Math.sin(t * 1.7));
    this.armR.rotation.x = -0.5 + 0.25 * Math.sin(t * 5); this.armL.rotation.x = -0.4 - 0.2 * Math.sin(t * 4 + 1);
  }
}

// ---------- poses ----------
type P4 = Pick<NapPose, "armR" | "armL" | "legR" | "legL" | "bob">;
const LEGS = (abre = 0.13): Pick<NapPose, "legR" | "legL"> => ({
  legR: [[-0.11, 0.42, 0], [-abre, 0.24, 0.01], [-abre - 0.01, 0.05, 0.02]],
  legL: [[0.11, 0.42, 0], [abre, 0.24, 0.01], [abre + 0.01, 0.05, 0.02]],
});
/** brazos cruzados, firme (respira) */
export const CRUZADO = (t: number): P4 => {
  const b = 0.006 * Math.sin(t * 2.2);
  return {
    armR: [[-0.235, 0.98, 0.02], [-0.31, 0.8 + b, 0.2], [0.22, 0.83 + b, 0.34]],
    armL: [[0.235, 0.98, 0.02], [0.31, 0.84 + b, 0.22], [-0.22, 0.9 + b, 0.4]], ...LEGS(), bob: b,
  };
};
/** de pie, brazos abajo un poco separados (respira, se balancea apenas) */
export const PARADO = (t = 0): P4 => {
  const b = 0.006 * Math.sin(t * 2.2), w = 0.015 * Math.sin(t * 1.1);
  return { armR: [[-0.235, 0.98, 0.02], [-0.33, 0.74 + b, 0.0], [-0.33 - w, 0.52 + b, 0.07]], armL: [[0.235, 0.98, 0.02], [0.33, 0.74 + b, 0.0], [0.33 + w, 0.52 + b, 0.07]], ...LEGS(0.14), bob: b };
};
export type { Limb };

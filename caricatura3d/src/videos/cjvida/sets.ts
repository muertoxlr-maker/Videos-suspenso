// Escenarios de «Si nacieras como CJ»: Grove Street (calle cerrada con casitas de un piso, pasto seco, banqueta,
// palmeras altas, postes de luz con cables, reja de malla) y el cuarto de bebé (cuna de madera con barrotes).
// Todo original, sin logos ni copiar el mapa del juego. La calle corre en x; las casas miran a +z.
import * as THREE from "three";
import { NOINK } from "../alejandro/ink";
import { toon, box, ball, cyl, mesh, rep, ctex, between, hh } from "../napoleon/kit";

export const CUARTO_X = 200; // el cuarto del bebé queda lejos de la calle

const asfalto = () => ctex("cj_asfalto", 1024, 1024, (g, r) => {
  g.fillStyle = "#77706c"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 9000; i++) { g.fillStyle = r() < 0.5 ? "rgba(40,36,36,0.25)" : "rgba(170,160,150,0.22)"; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 3, 2 + r() * 3); }
  g.strokeStyle = "rgba(40,36,36,0.45)"; g.lineWidth = 3; // grietas
  for (let i = 0; i < 10; i++) { let x = r() * 1024, y = r() * 1024; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - 0.5) * 80; y += (r() - 0.5) * 80; g.lineTo(x, y); } g.stroke(); }
});
const pasto = () => ctex("cj_pasto", 1024, 1024, (g, r) => {
  g.fillStyle = "#9aa84e"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 60; i++) { const x = r() * 1024, y = r() * 1024, rr = 60 + r() * 120, gr = g.createRadialGradient(x, y, 0, x, y, rr); const c = r() < 0.5 ? "#c8b468" : "#7c8c3a"; gr.addColorStop(0, c + "88"); gr.addColorStop(1, c + "00"); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  g.lineCap = "round";
  for (let i = 0; i < 12000; i++) { const x = r() * 1024, y = r() * 1024, l = 8 + r() * 18; g.strokeStyle = r() < 0.5 ? "#6e7e34" : r() < 0.7 ? "#c8b86a" : "#aab85a"; g.globalAlpha = 0.4 + r() * 0.4; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 6, y - l); g.stroke(); }
  g.globalAlpha = 1;
});
const banqueta = () => ctex("cj_banqueta", 512, 512, (g, r) => {
  g.fillStyle = "#c9c0b2"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3000; i++) { g.fillStyle = r() < 0.5 ? "rgba(120,110,100,0.18)" : "rgba(240,235,225,0.25)"; g.fillRect(r() * 512, r() * 512, 2, 2); }
  g.fillStyle = "rgba(110,100,92,0.7)"; g.fillRect(0, 0, 512, 5); g.fillRect(0, 0, 5, 512);
});
/** pared de madera horizontal (siding) */
const siding = (key: string, base: string, dark: string) => ctex("cj_siding_" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) { g.fillStyle = dark; g.globalAlpha = 0.55; g.fillRect(0, y + 28, 512, 4); g.globalAlpha = 0.12; g.fillRect(0, y, 512, 10); }
  g.globalAlpha = 1;
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(80,60,40,${0.05 + r() * 0.08})`; g.fillRect(r() * 512, r() * 512, 20 + r() * 80, 2); } // desgaste
});
const tejas = () => ctex("cj_tejas", 512, 512, (g, r) => {
  g.fillStyle = "#5e5a5c"; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 24) for (let x = (y / 24) % 2 ? -20 : 0; x < 512; x += 40) {
    g.fillStyle = `rgb(${80 + r() * 30},${76 + r() * 26},${78 + r() * 26})`; g.fillRect(x + 2, y + 2, 36, 20);
  }
});

const glassM = () => toon("#9cc4d8");

/** casita de un piso con porche, techo de dos aguas, puerta y ventanas con marco (mira a +z) */
export const casa = (pared: string, marco: string, w = 6.4, d = 6) => {
  const g = new THREE.Group(), H = 2.7;
  const wallM = toon("#ffffff", rep(siding(pared, pared, "#5a4a3a"), w / 2, H / 2)), frameM = toon(marco), trim = toon("#f2eee2");
  g.add(mesh(new THREE.BoxGeometry(w, H, d), wallM, 0, H / 2 + 0.3, 0));
  g.add(box(w + 0.1, 0.32, d + 0.1, toon("#a49a8a"), 0, 0.16, 0)); // cimiento
  // techo de dos aguas (prisma) con alero
  const roof = new THREE.Shape(); roof.moveTo(-d / 2 - 0.5, 0); roof.lineTo(0, 1.5); roof.lineTo(d / 2 + 0.5, 0); roof.lineTo(-d / 2 - 0.5, 0);
  const rg = new THREE.ExtrudeGeometry(roof, { depth: w + 0.6, bevelEnabled: false }); rg.translate(0, 0, -(w + 0.6) / 2); rg.rotateY(Math.PI / 2);
  g.add(mesh(rg, [toon("#7a7274"), toon("#ffffff", rep(tejas(), 3, 3))], 0, H + 0.3, 0));
  g.add(box(w + 0.62, 0.14, 0.12, trim, 0, H + 0.3, d / 2 + 0.5)); // fascia
  // puerta (verde Grove Street en la casa de CJ) con marco, manija y escalón
  const fz = d / 2 + 0.03;
  g.add(box(1.1, 2.15, 0.08, trim, -0.6, 1.4, fz));
  g.add(box(0.92, 2.0, 0.08, frameM, -0.6, 1.35, fz + 0.03));
  for (const [y, h] of [[1.85, 0.6], [0.95, 0.6]]) g.add(box(0.64, h, 0.02, toon(marco === "#2f7a3a" ? "#3a8a46" : marco), -0.6, y, fz + 0.08));
  g.add(ball(0.05, 0.05, 0.05, toon("#d8c070"), -0.28, 1.3, fz + 0.12));
  // porche: losa, dos postes y techito
  g.add(box(2.6, 0.12, 1.5, toon("#b8ae9e"), -0.6, 0.31, d / 2 + 0.75));
  g.add(box(2.6, 0.16, 0.5, toon("#b0a696"), -0.6, 0.08, d / 2 + 1.75)); // escalón
  for (const sx of [-1.8, 0.6]) g.add(cyl(0.07, 0.07, 2.2, trim, sx, 1.47, d / 2 + 1.4));
  g.add(box(2.9, 0.12, 1.7, trim, -0.6, 2.62, d / 2 + 0.8));
  // ventanas con marco, vidrio, cruz y repisa
  for (const wx of [1.6, w / 2 - 0.6 > 2.4 ? 2.5 : 1.6].slice(0, 1)) {
    g.add(box(1.5, 1.2, 0.08, trim, wx, 1.75, fz));
    g.add(box(1.3, 1.0, 0.06, glassM(), wx, 1.75, fz + 0.03));
    g.add(box(0.06, 1.0, 0.08, trim, wx, 1.75, fz + 0.06)); g.add(box(1.3, 0.06, 0.08, trim, wx, 1.75, fz + 0.06));
    g.add(box(1.7, 0.08, 0.2, trim, wx, 1.12, fz + 0.08));
    g.add(box(0.2, 1.2, 0.04, frameM, wx - 0.9, 1.75, fz + 0.04)); g.add(box(0.2, 1.2, 0.04, frameM, wx + 0.9, 1.75, fz + 0.04)); // contraventanas
  }
  return g;
};

/** palmera alta y delgada de Los Santos: tronco con anillos, penacho de hojas */
export const palmera = (h = 9) => {
  const g = new THREE.Group(), trunkM = toon("#8a7458"), ring = toon("#6e5a44"), leaf = toon("#5c8a3a"), leafD = toon("#4a7430");
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.15, h * 0.4, 0), new THREE.Vector3(0.45, h * 0.8, 0), new THREE.Vector3(0.6, h, 0)]);
  g.add(mesh(new THREE.TubeGeometry(curve, 24, 0.14, 10), trunkM));
  for (let i = 1; i < 12; i++) { const p = curve.getPoint(i / 12); g.add(mesh(new THREE.TorusGeometry(0.15 - i * 0.003, 0.025, 6, 14).rotateX(Math.PI / 2), ring, p.x, p.y, p.z)); }
  const top = curve.getPoint(1);
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + hh(i, 2) * 0.3, droop = 0.4 + hh(i, 3) * 0.6, L = 1.8 + hh(i, 4) * 0.6;
    const pts = [0, 0.33, 0.66, 1].map((u) => new THREE.Vector3(Math.cos(a) * L * u, 0.5 * u - droop * u * u * 1.6, Math.sin(a) * L * u));
    const lf = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.12, 4); lf.scale(1, 0.35, 1);
    g.add(mesh(lf, i % 2 ? leaf : leafD, top.x, top.y, top.z));
  }
  g.add(ball(0.25, 0.22, 0.25, toon("#7a6440"), top.x, top.y - 0.05, top.z));
  return g;
};

/** poste de luz de madera con lámpara y travesaño */
export const poste = () => {
  const g = new THREE.Group(), wood = toon("#6e5a46");
  g.add(cyl(0.11, 0.09, 8, wood, 0, 4, 0));
  g.add(box(1.6, 0.1, 0.1, wood, 0, 7.4, 0));
  g.add(box(0.1, 0.1, 1.2, toon("#8a8a8a"), 0, 6.6, 0.55)); g.add(box(0.4, 0.14, 0.24, toon("#cfcfc6"), 0, 6.55, 1.15));
  return g;
};

/** reja de malla ciclónica entre dos x (a lo largo de x) */
const malla = () => ctex("cj_malla", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256); g.strokeStyle = "#b8b8b4"; g.lineWidth = 4;
  for (let i = -256; i < 512; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.stroke(); g.beginPath(); g.moveTo(i + 256, 0); g.lineTo(i, 256); g.stroke(); }
});
export const reja = (x0: number, x1: number, z: number) => {
  const g = new THREE.Group(), post = toon("#9a9a96"), L = x1 - x0;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(L, 1.2), new THREE.MeshToonMaterial({ map: rep(malla(), L / 0.5, 1.2 / 0.5), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }));
  m.position.set((x0 + x1) / 2, 0.6, z); m.layers.set(NOINK); g.add(m);
  for (let x = x0; x <= x1 + 0.01; x += 2.4) g.add(cyl(0.035, 0.035, 1.3, post, x, 0.65, z));
  const rail = cyl(0.03, 0.03, L, post, (x0 + x1) / 2, 1.22, z); rail.rotation.z = Math.PI / 2; g.add(rail);
  return g;
};

/** coche viejo tipo lowrider (genérico, sin marca), verde, estacionado; mira a +x */
export const carro = (color = "#3e7a4a") => {
  const g = new THREE.Group(), paint = toon(color), chrome = toon("#d8d8d0"), tire = toon("#232022"), glass = glassM();
  g.add(box(4.6, 0.55, 1.8, paint, 0, 0.6, 0));
  g.add(box(2.4, 0.5, 1.6, paint, -0.3, 1.12, 0));
  g.add(box(2.2, 0.42, 1.64, glass, -0.3, 1.12, 0));
  g.add(box(0.06, 0.5, 1.62, paint, -0.3, 1.12, 0));
  g.add(box(4.66, 0.1, 1.84, chrome, 0, 0.36, 0));
  for (const [x, z] of [[1.45, 0.86], [-1.45, 0.86], [1.45, -0.86], [-1.45, -0.86]]) {
    const w = cyl(0.36, 0.36, 0.24, tire, x, 0.36, z, 24); w.rotation.x = Math.PI / 2; g.add(w);
    const c = cyl(0.2, 0.2, 0.26, chrome, x, 0.36, z, 16); c.rotation.x = Math.PI / 2; g.add(c);
  }
  for (const z of [0.6, -0.6]) { g.add(ball(0.12, 0.1, 0.12, toon("#fff4c8"), 2.31, 0.66, z)); g.add(ball(0.1, 0.08, 0.1, toon("#c83a2a"), -2.31, 0.66, z)); }
  return g;
};

export class GroveStreet {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    // calle (asfalto) a lo largo de x en z = 3..11, banqueta, pasto de los jardines
    R.add(mesh(new THREE.PlaneGeometry(160, 8).rotateX(-Math.PI / 2), toon("#ffffff", rep(asfalto(), 160 / 4, 2)), 0, 0, 7, false));
    R.add(mesh(new THREE.PlaneGeometry(160, 60).rotateX(-Math.PI / 2), toon("#ffffff", rep(asfalto(), 40, 15)), 0, -0.01, 40, false));
    for (const z of [2.2, 11.8]) {
      R.add(mesh(new THREE.BoxGeometry(160, 0.15, 1.6), toon("#ffffff", rep(banqueta(), 160 / 1.6, 1)), 0, 0.075, z));
      R.add(box(160, 0.17, 0.1, toon("#d8d0c2"), 0, 0.085, z + (z < 5 ? 0.8 : -0.8)));
    }
    R.add(mesh(new THREE.PlaneGeometry(160, 30).rotateX(-Math.PI / 2), toon("#ffffff", rep(pasto(), 40, 8)), 0, 0.02, -13.6, false));
    // caminito de la banqueta a la puerta de la casa de CJ (x = -0.6)
    R.add(box(1.1, 0.05, 4.2, toon("#ffffff", rep(banqueta(), 1, 4)), -0.6, 0.03, -0.6));
    // casas: la de CJ al centro (verde y crema), vecinas a los lados y enfrente
    const cols: [string, string][] = [["#e8dcc0", "#2f7a3a"], ["#c8d4dc", "#5a5a6a"], ["#e6c2a0", "#7a4a2a"], ["#d0d8b0", "#4a5a3a"], ["#f0e0c8", "#8a3a2a"], ["#c0c8c0", "#3a4a5a"]];
    const cj = casa(cols[0][0], cols[0][1]); cj.position.set(0, 0, -5.8); R.add(cj);
    for (let i = 1; i <= 4; i++) for (const s of [-1, 1]) {
      const c = cols[(i * 2 + (s > 0 ? 1 : 0)) % 6]; const h = casa(c[0], c[1]); h.position.set(s * i * 10.5, 0, -5.8 - hh(i, s + 3) * 0.6); R.add(h);
    }
    for (let i = -4; i <= 4; i++) { // las de enfrente (miran a -z)
      const c = cols[(i + 9) % 6]; const h = casa(c[0], c[1]); h.position.set(i * 10.5 + 4, 0, 20); h.rotation.y = Math.PI; R.add(h);
    }
    // palmeras altas, postes con cables, reja frente a las vecinas
    for (const [x, z, h] of [[-4.6, 0.6, 11], [5.2, 0.4, 9.5], [-15, 1, 10], [16, 0.8, 12], [-27, 0.6, 9], [28, 1, 10.5], [9, 13, 11], [-9, 13.4, 9.6]]) { const p = palmera(h); p.position.set(x, 0, z); p.rotation.y = hh(x, 1) * 6; R.add(p); }
    const xs = [-30, -12, 6, 24, 42];
    for (const x of xs) { const p = poste(); p.position.set(x, 0, 1.6); R.add(p); }
    for (let i = 0; i < xs.length - 1; i++) for (const dz of [-0.7, 0.7]) {
      const c = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(xs[i], 7.4, 1.6 + dz), new THREE.Vector3((xs[i] + xs[i + 1]) / 2, 6.6, 1.6 + dz), new THREE.Vector3(xs[i + 1], 7.4, 1.6 + dz)]), 16, 0.015, 4), toon("#2a2428"));
      c.layers.set(NOINK); R.add(c);
    }
    R.add(reja(-9.5, -3.4, 1.2), reja(3.4, 9.5, 1.2));
    const car = carro(); car.position.set(4.2, 0, 4.2); R.add(car);
    // cerros secos y ciudad lejana al fondo
    const hillM = [toon("#c8a878"), toon("#b89868")];
    for (let i = 0; i < 10; i++) R.add(ball(40 + hh(i, 1) * 30, 10 + hh(i, 2) * 12, 20, hillM[i % 2], -150 + i * 34, -2, -120 - hh(i, 3) * 40, 32));
  }
}

const papelTapiz = () => ctex("cj_tapiz", 512, 512, (g, r) => {
  g.fillStyle = "#e9dcc0"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(150,170,130,0.35)"; g.fillRect(x, 0, 18, 512); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(120,90,60,${0.03 + r() * 0.05})`; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
const tapete = () => ctex("cj_tapete", 512, 512, (g) => {
  g.fillStyle = "#b8504a"; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "#e8c890"; g.lineWidth = 14; g.strokeRect(30, 30, 452, 452); g.lineWidth = 6; g.strokeRect(70, 70, 372, 372);
});
const piso = () => ctex("cj_piso", 512, 512, (g, r) => {
  g.fillStyle = "#a87a50"; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 64) { g.fillStyle = "rgba(60,40,24,0.6)"; g.fillRect(0, y, 512, 3); for (let i = 0; i < 20; i++) { g.fillStyle = `rgba(80,50,30,${0.1 + r() * 0.15})`; g.fillRect(r() * 512, y + 6 + r() * 54, 40 + r() * 100, 2); } }
});

/** cuna de madera: patas, barandales con barrotes, colchón y cobija; centro en (0,0,0), mira a +z */
export const cuna = () => {
  const g = new THREE.Group(), wood = toon("#c89058"), dark = toon("#9a6a3a");
  const W = 1.3, D = 0.75, H0 = 0.42, H1 = 1.05;
  for (const [x, z] of [[-W / 2, -D / 2], [W / 2, -D / 2], [-W / 2, D / 2], [W / 2, D / 2]]) g.add(box(0.07, H1 + 0.08, 0.07, dark, x, (H1 + 0.08) / 2, z));
  g.add(box(W, 0.08, D, wood, 0, H0, 0));                       // base
  g.add(box(W - 0.06, 0.16, D - 0.06, toon("#f4f0e8"), 0, H0 + 0.12, 0)); // colchón
  g.add(box(W * 0.5, 0.05, D - 0.1, toon("#e8a8b0"), 0.25, H0 + 0.22, 0)); // cobija
  for (const z of [-D / 2, D / 2]) { g.add(box(W, 0.06, 0.06, wood, 0, z > 0 ? 0.82 : H1, z)); g.add(box(W, 0.05, 0.05, wood, 0, H0 + 0.05, z)); }
  for (const x of [-W / 2, W / 2]) { g.add(box(0.06, 0.06, D, wood, x, H1, 0)); g.add(box(0.05, H1 - H0, D, wood, x, (H0 + H1) / 2 + 0.03, 0)); } // cabeceras macizas
  for (const z of [-D / 2]) for (let i = 1; i < 12; i++) g.add(cyl(0.018, 0.018, H1 - H0, wood, -W / 2 + (i * W) / 12, (H0 + H1) / 2, z, 8)); // barrotes de atrás
  for (let i = 1; i < 12; i++) g.add(cyl(0.018, 0.018, 0.82 - H0, wood, -W / 2 + (i * W) / 12, (H0 + 0.82) / 2, D / 2, 8)); // adelante, hueco para ver al bebé
  return g;
};

export class Cuarto {
  root = new THREE.Group();
  constructor() {
    const R = this.root, X = CUARTO_X;
    R.add(mesh(new THREE.PlaneGeometry(6, 6).rotateX(-Math.PI / 2), toon("#ffffff", rep(piso(), 3, 3)), X, 0, 0, false));
    R.add(mesh(new THREE.PlaneGeometry(2.4, 1.6).rotateX(-Math.PI / 2), toon("#ffffff", tapete()), X + 0.2, 0.01, 0.6, false));
    const wall = toon("#ffffff", rep(papelTapiz(), 3, 1.5));
    R.add(mesh(new THREE.PlaneGeometry(6, 3), wall, X, 1.5, -1.4));
    const side = mesh(new THREE.PlaneGeometry(6, 3), wall, X - 2.2, 1.5, 1.5); side.rotation.y = Math.PI / 2; R.add(side);
    R.add(box(6, 0.14, 0.04, toon("#f2eee2"), X, 0.07, -1.38)); // zócalo
    // ventana con cortinas: luz de la tarde
    R.add(box(1.2, 1.0, 0.06, toon("#f2eee2"), X + 1.3, 1.75, -1.38)); R.add(box(1.04, 0.84, 0.04, toon("#bfe0f0"), X + 1.3, 1.75, -1.35));
    R.add(box(0.04, 0.84, 0.06, toon("#f2eee2"), X + 1.3, 1.75, -1.33));
    for (const s of [-1, 1]) R.add(box(0.32, 1.3, 0.05, toon("#e8a8b0"), X + 1.3 + s * 0.72, 1.62, -1.3));
    const c = cuna(); c.position.set(X, 0, -0.6); R.add(c);
    // pañuelo verde colgado del barandal (guarda ese dato) y un sonajero
    const pan = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.26, 3), toon("#2f8a3e")); pan.position.set(X + 0.45, 0.96, -0.6 + 0.4); pan.rotation.set(Math.PI, 0, 0); R.add(pan);
    R.add(ball(0.06, 0.06, 0.06, toon("#f0c040"), X - 0.35, 0.62, -0.5), cyl(0.012, 0.012, 0.16, toon("#e06040"), X - 0.27, 0.6, -0.5));
    // cómoda con lámpara
    R.add(box(0.9, 0.8, 0.5, toon("#b88250"), X - 1.6, 0.4, -1.1));
    for (const y of [0.22, 0.58]) R.add(box(0.8, 0.28, 0.02, toon("#c89462"), X - 1.6, y, -0.84), ball(0.025, 0.025, 0.025, toon("#e0c070"), X - 1.6, y, -0.82));
    R.add(cyl(0.1, 0.07, 0.3, toon("#6a8ab8"), X - 1.6, 0.95, -1.1), cyl(0.2, 0.12, 0.24, toon("#f4e4c0"), X - 1.6, 1.22, -1.1));
  }
}
export { between, NOINK };

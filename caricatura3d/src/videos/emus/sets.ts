// Escenarios de «La Guerra de los Emús»: campo de trigo dorado (suelo pintado + matas de trigo instanciadas), tierra roja
// y cerros al fondo, eucaliptos, ametralladora Lewis en tripié, camión de los años 30 y la loma del final.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { NOINK } from "../alejandro/ink";
import { toon, box, ball, cyl, mesh, rep, ctex, between, hh } from "../napoleon/kit";

export const X1 = 0, X2 = 40, X3 = 80, X4 = 170, X5 = 280;

const wheatGround = () => ctex("wheatGround", 1024, 1024, (g, r) => {
  g.fillStyle = "#e2b443"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 80; i++) {
    const x = r() * 1024, y = r() * 1024, rr = 50 + r() * 140, gr = g.createRadialGradient(x, y, 0, x, y, rr);
    const c = r() < 0.5 ? "#c8922c" : "#f2cf5e"; gr.addColorStop(0, c + "55"); gr.addColorStop(1, c + "00"); g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr);
  }
  g.lineCap = "round";
  for (let i = 0; i < 16000; i++) {
    const x = r() * 1024, y = r() * 1024, l = 14 + r() * 36, a = (r() - 0.5) * 0.4, k = r();
    g.strokeStyle = k < 0.4 ? "#b8842a" : k < 0.85 ? "#f6d46a" : "#d8a43a"; g.globalAlpha = 0.35 + r() * 0.5; g.lineWidth = 1.5 + r() * 2;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * l, y - Math.cos(a) * l); g.stroke();
  }
  g.globalAlpha = 1;
});
const redDirt = () => ctex("redDirt", 512, 512, (g, r) => {
  g.fillStyle = "#c4612e"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "rgba(150,60,30,0.35)" : "rgba(230,140,80,0.35)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 2 + r() * 8, 1 + r() * 3, r() * 3, 0, 6.3); g.fill(); }
});

/** mata de trigo: tallos + espigas (sin contorno de tinta para que no haga ruido) */
const clumpGeo = () => {
  const parts: THREE.BufferGeometry[] = [];
  const r = (i: number, s: number) => hh(i, s);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + r(i, 1), d = 0.03 + r(i, 2) * 0.1, h = 0.38 + r(i, 3) * 0.16;
    const x = Math.cos(a) * d, z = Math.sin(a) * d, lean = (r(i, 4) - 0.5) * 0.25;
    const st = new THREE.CylinderGeometry(0.008, 0.012, h, 5); st.translate(0, h / 2, 0); st.rotateZ(lean); st.translate(x, 0, z);
    const hd = new THREE.SphereGeometry(1, 7, 5); hd.scale(0.016, 0.055, 0.016); hd.translate(0, h + 0.05, 0); hd.rotateZ(lean); hd.translate(x, 0, z);
    parts.push(st.toNonIndexed(), hd.toNonIndexed());
  }
  return mergeGeometries(parts);
};

export class Field {
  root = new THREE.Group(); wheat: THREE.InstancedMesh;
  constructor() {
    const R = this.root;
    const g = mesh(new THREE.PlaneGeometry(700, 70).rotateX(-Math.PI / 2), toon("#ffffff", rep(wheatGround(), 700 / 3.2, 70 / 3.2)), 150, 0, -10, false);
    R.add(g);
    // tierra roja y cerros al fondo
    R.add(mesh(new THREE.PlaneGeometry(900, 300).rotateX(-Math.PI / 2), toon("#ffffff", rep(redDirt(), 120, 40)), 150, -0.01, -190, false));
    const hillM = [toon("#c0582c"), toon("#b24e28"), toon("#cc6a36")];
    for (let i = 0; i < 16; i++) {
      const x = -120 + i * 34 + hh(i, 1) * 20, z = -110 - hh(i, 2) * 80, rx = 40 + hh(i, 3) * 40, ry = 8 + hh(i, 4) * 14;
      R.add(ball(rx, ry, 20 + hh(i, 5) * 10, hillM[i % 3], x, -ry * 0.2, z, 40));
    }
    // eucaliptos (copa gris verde, tronco claro) dispersos en la tierra roja
    for (let i = 0; i < 40; i++) R.add(gum(-80 + i * 11 + hh(i, 6) * 8, -38 - hh(i, 7) * 30, 0.9 + hh(i, 8) * 0.7));
    // matas de trigo: solo cerca de cada toma
    const zones: [number, number, number, number][] = [[X1 - 8, X1 + 10, -12, 2.6], [X2 - 6, X2 + 8, -8, 1.2], [X3 - 4, X3 + 60, -10, 1.8], [X4 - 6, X4 + 60, -9, 4], [X5 - 14, X5 + 10, -6, 2.6]];
    const pts: [number, number, number, number][] = [];
    let id = 0;
    for (const [x0, x1, z0, z1] of zones) for (let x = x0; x < x1; x += 0.55) for (let z = z0; z < z1; z += 0.5, id++) {
      pts.push([x + (hh(id, 11) - 0.5) * 0.4, z + (hh(id, 12) - 0.5) * 0.4, hh(id, 13) * 6.28, 0.85 + hh(id, 14) * 0.4]);
    }
    this.wheat = new THREE.InstancedMesh(clumpGeo(), toon("#ffffff"), pts.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
    pts.forEach(([x, z, a, s], i) => {
      m.compose(new THREE.Vector3(x, 0, z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), a), new THREE.Vector3(s * 0.85, s * (0.8 + hh(i, 15) * 0.2), s * 0.85));
      this.wheat.setMatrixAt(i, m); this.wheat.setColorAt(i, c.set(hh(i, 16) < 0.5 ? "#f6d878" : "#eac25a"));
    });
    this.wheat.layers.set(NOINK); this.wheat.castShadow = true; this.wheat.receiveShadow = true;
    R.add(this.wheat);
  }
  /** abre un hueco en el trigo (escala 0) dentro de un rectángulo, para que nada tape a los personajes en primer plano */
  clear(x0: number, x1: number, z0: number, z1: number) {
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    for (let i = 0; i < this.wheat.count; i++) {
      this.wheat.getMatrixAt(i, m); m.decompose(p, q, s);
      if (p.x > x0 && p.x < x1 && p.z > z0 && p.z < z1) { m.compose(p, q, s.set(0.0001, 0.0001, 0.0001)); this.wheat.setMatrixAt(i, m); }
    }
    this.wheat.instanceMatrix.needsUpdate = true;
  }
}

/** eucalipto de caricatura */
export const gum = (x: number, z: number, s = 1) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  const trunk = toon("#e8dccb"), leaf = toon("#7f9a6a");
  g.add(cyl(0.16, 0.1, 3.2, trunk, 0, 1.6, 0, 10));
  for (const [dx, dy, dz, r] of [[0, 3.6, 0, 1.1], [-0.8, 3.1, 0.2, 0.8], [0.8, 3.2, -0.1, 0.85], [0.2, 4.2, 0.1, 0.7]]) g.add(ball(r * 1.15, r * 0.7, r, leaf, dx, dy, dz, 18));
  return g;
};

/** ametralladora Lewis (cañón con camisa gruesa, cargador de tambor) sobre tripié; apunta a +z; boca a y≈0.95 */
export class MachineGun {
  root = new THREE.Group(); gun = new THREE.Group(); legs: THREE.Mesh[] = [];
  constructor(tripod = true) {
    const dark = toon("#2e3230"), olive = toon("#4d523e"), wood = toon("#8a5a32");
    const G = this.gun; G.position.set(0, 0.95, 0); this.root.add(G);
    const shroud = cyl(0.065, 0.065, 0.8, olive, 0, 0, 0.2, 20); shroud.rotation.x = Math.PI / 2; G.add(shroud);
    for (let k = 0; k < 6; k++) { const r = cyl(0.072, 0.072, 0.02, dark, 0, 0, -0.1 + k * 0.12, 20); r.rotation.x = Math.PI / 2; G.add(r); }
    const muzzle = cyl(0.03, 0.04, 0.16, dark, 0, 0, 0.66, 14); muzzle.rotation.x = Math.PI / 2; G.add(muzzle);
    G.add(box(0.1, 0.12, 0.34, dark, 0, -0.01, -0.32));
    G.add(cyl(0.15, 0.15, 0.06, dark, 0, 0.1, -0.24, 28), cyl(0.04, 0.04, 0.07, olive, 0, 0.11, -0.24, 12));
    const stock = box(0.07, 0.14, 0.34, wood, 0, -0.05, -0.62); stock.rotation.x = 0.15; G.add(stock);
    G.add(box(0.04, 0.12, 0.05, wood, 0, -0.1, -0.42));
    if (tripod) {
      this.root.add(cyl(0.035, 0.035, 0.12, dark, 0, 0.88, 0, 10));
      for (const a of [0, 2.1, -2.1]) {
        const l = mesh(new THREE.CylinderGeometry(1, 1, 1, 8), dark);
        between(l, { x: 0, y: 0.85, z: 0 }, { x: Math.sin(a) * 0.55, y: 0.02, z: Math.cos(a) * 0.55 + 0.05 }); l.scale.x = l.scale.z = 0.025;
        this.root.add(l); this.legs.push(l);
      }
    }
  }
}

const spokeWheel = (r: number) => {
  const g = new THREE.Group(), tire = toon("#1e1c1c"), rim = toon("#c8b48a"), hub = toon("#3a3a36");
  const t = mesh(new THREE.TorusGeometry(r - 0.06, 0.07, 12, 40), tire); g.add(t);
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2, s = mesh(new THREE.CylinderGeometry(0.018, 0.022, 1, 6), rim); between(s, { x: 0, y: 0, z: 0 }, { x: Math.cos(a) * (r - 0.1), y: Math.sin(a) * (r - 0.1), z: 0 }); s.scale.x = s.scale.z = 1; g.add(s); }
  const h = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 18), hub); h.rotation.x = Math.PI / 2; g.add(h);
  return g;
};

/** camión de los años 30 (cabina, cofre largo, salpicaderas curvas, caja de madera); mira a +x; ruedas en y = r */
export class Truck {
  root = new THREE.Group(); body = new THREE.Group(); wheels: THREE.Group[] = [];
  constructor() {
    const R = this.root, B = this.body; R.add(B);
    const paint = toon("#5c7044"), dark = toon("#24261e"), wood = toon("#a67a48"), glass = toon("#bfe0ee"), chrome = toon("#e8e4d8");
    const Rw = 0.42;
    for (const [x, z] of [[1.35, 0.78], [1.35, -0.78], [-1.25, 0.78], [-1.25, -0.78]] as const) { const w = spokeWheel(Rw); w.position.set(x, Rw, z); R.add(w); this.wheels.push(w); }
    B.position.y = Rw;
    B.add(box(4.0, 0.14, 1.3, dark, 0, 0.12, 0)); // chasis
    // cofre y parrilla
    B.add(box(1.2, 0.62, 1.0, paint, 1.55, 0.55, 0));
    const hoodTop = cyl(0.5, 0.5, 1.2, paint, 1.55, 0.86, 0, 20); hoodTop.rotation.z = Math.PI / 2; hoodTop.scale.set(1, 1, 0.25); B.add(hoodTop);
    B.add(box(0.08, 0.6, 0.86, chrome, 2.16, 0.56, 0));
    for (let k = 0; k < 7; k++) B.add(box(0.1, 0.5, 0.03, dark, 2.18, 0.56, -0.36 + k * 0.12));
    for (const z of [0.42, -0.42]) { const l = cyl(0.1, 0.1, 0.08, chrome, 2.16, 0.98, z, 16); l.rotation.z = Math.PI / 2; B.add(l); B.add(ball(0.08, 0.08, 0.03, toon("#fff6c8"), 2.21, 0.98, z)); }
    // salpicaderas curvas
    for (const [x, z] of [[1.35, 0.78], [-1.25, 0.78], [1.35, -0.78], [-1.25, -0.78]] as const) {
      const f = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 20, 1, false, -Math.PI / 2, Math.PI), dark, x, 0.12, z); f.rotation.x = Math.PI / 2; f.rotation.y = Math.PI / 2; B.add(f);
    }
    B.add(box(1.4, 0.06, 0.26, dark, 0.05, 0.3, 0.78), box(1.4, 0.06, 0.26, dark, 0.05, 0.3, -0.78)); // estribos
    // cabina
    B.add(box(0.95, 1.0, 1.24, paint, 0.5, 0.88, 0));
    B.add(box(1.05, 0.08, 1.32, dark, 0.5, 1.42, 0));
    B.add(box(0.04, 0.42, 1.0, glass, 0.99, 1.08, 0));
    for (const z of [0.63, -0.63]) B.add(box(0.5, 0.36, 0.03, glass, 0.55, 1.1, z));
    // caja de madera
    B.add(box(2.3, 0.1, 1.5, wood, -1.15, 0.38, 0));
    for (const z of [0.72, -0.72]) B.add(box(2.3, 0.4, 0.06, wood, -1.15, 0.62, z));
    B.add(box(0.06, 0.4, 1.5, wood, -2.28, 0.62, 0));
    for (let k = 0; k < 4; k++) for (const z of [0.73, -0.73]) B.add(box(0.06, 0.42, 0.07, dark, -0.1 - k * 0.7, 0.62, z));
  }
}

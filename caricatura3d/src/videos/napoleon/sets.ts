// Escenarios: (1) edificio de jaulas «RABBITS», (2) campamento con carpa roja y mesa de picnic, (3) carruaje con caballo.
// Cada escenario es un grupo con su propio suelo; World enciende solo el del plano activo.
import * as THREE from "three";
import { toon, box, ball, cyl, mesh, rep, ctex, grassTex, dirtTex, woodTex, signTex, panelTex, tentTex, flagTex, between } from "./kit";

export const CAGE = { W: 1.7, H: 1.05, D: 1.1, BASE: 0.12, N: 16, X0: -1.3, YAW: -0.27 };
export const CAMP_X = 60;
export const CARR_X = 120;
export const CARR_K = 1.3; // the carriage (and horse) are big next to the rabbits, like the reference

const ground = (tex: THREE.Texture, cx: number, size = 160, tile = 3.2) => {
  const t = rep(tex, size / tile, size / tile);
  const g = mesh(new THREE.PlaneGeometry(size, size).rotateX(-Math.PI / 2), toon("#ffffff", t), cx, 0, 0, false);
  return g;
};

const tree = (x: number, z: number, s = 1, col = "#6f9a33") => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  g.add(cyl(0.14, 0.11, 2.0, toon("#7a4a2a"), 0, 1.0, 0, 12));
  const leaf = toon(col);
  for (const [dx, dy, dz, r] of [[0, 2.6, 0, 0.85], [-0.55, 2.25, 0.2, 0.62], [0.55, 2.3, 0.1, 0.66], [0.1, 3.15, -0.1, 0.6], [-0.3, 2.9, 0.35, 0.5]]) g.add(ball(r, r * 0.95, r, leaf, dx, dy, dz, 24));
  return g;
};
const hill = (x: number, z: number, rx: number, ry: number, rz: number, col: string) => ball(rx, ry, rz, toon(col), x, -ry * 0.15, z, 48);

// ======================= 1. the rabbit cages =======================
export class Cages {
  root = new THREE.Group(); bld = new THREE.Group();
  doors: { g: THREE.Group; m: number; r: number }[] = [];
  constructor() {
    const R = this.root;
    R.add(ground(grassTex("grassY", "#b0a02a", "#7f7212", "#d6c440", "#9a9822"), 0, 200));
    R.add(this.bld); this.bld.rotation.y = CAGE.YAW;
    const { W, H, D, BASE, N, X0 } = CAGE;
    const wood = toon("#ffffff", rep(woodTex("woodO2", "#d2722f", "#9a4818", "#eca060"), 1, 1));
    const woodDark = toon("#ffffff", woodTex("woodD", "#a84c22", "#6e2c10", "#c96a3a"));
    const backM = toon("#f7a262", null, { emissive: new THREE.Color("#b05018"), emissiveIntensity: 0.5 });
    const barM = toon("#c06a32");
    for (let m = 0; m < N; m++) {
      const x0 = X0 + m * (W + 0.06);
      const g = new THREE.Group(); g.position.set(x0, 0, 0); this.bld.add(g);
      g.add(box(W, BASE, D, wood, W / 2, BASE / 2, -D / 2));
      for (let r = 0; r <= 2; r++) g.add(box(W, 0.07, D, wood, W / 2, BASE + r * H, -D / 2));
      g.add(box(W, 2 * H, 0.05, backM, W / 2, BASE + H, -D + 0.025));
      for (const sx of [0.03, W - 0.03]) g.add(box(0.06, 2 * H, D, woodDark, sx, BASE + H, -D / 2));
      for (const sx of [0.06, W - 0.06]) g.add(box(0.12, 2 * H + BASE + 0.08, 0.12, wood, sx, (2 * H + BASE + 0.08) / 2, -0.06));
      for (let r = 0; r < 2; r++) {
        const yb = BASE + r * H;
        g.add(box(W, 0.11, 0.1, wood, W / 2, yb + 0.07, -0.05));
        g.add(box(W, 0.1, 0.1, wood, W / 2, yb + H - 0.06, -0.05));
        // side slats seen through the bars
        for (const sx of [0.04, W - 0.04]) g.add(box(0.05, 0.06, D, woodDark, sx, yb + H * 0.5, -D / 2));
        // door: hinged on the left, swings outward (+z)
        const door = new THREE.Group(); door.position.set(0.13, yb + 0.12, 0.02); g.add(door);
        const dw = W - 0.26, dh = H - 0.24;
        door.add(box(dw, 0.06, 0.05, wood, dw / 2, 0.03, 0), box(dw, 0.06, 0.05, wood, dw / 2, dh - 0.03, 0));
        door.add(box(0.06, dh, 0.05, wood, 0.03, dh / 2, 0), box(0.06, dh, 0.05, wood, dw - 0.03, dh / 2, 0));
                for (let b = 1; b < 8; b++) { door.add(cyl(0.016, 0.016, dh, barM, (b * dw) / 8, dh / 2, 0, 8)); }
                this.doors.push({ g: door, m, r });
      }
    }
    // the long sign board on top + RABBITS panel
    const L = N * (W + 0.06), top = BASE + 2 * H + 0.05;
    const cream = toon("#f2dcc0"), creamD = toon("#e2c6a4");
    const plank = toon("#ffffff", rep(signTex(L, 0.95, ""), 1, 1));
    this.bld.add(box(L, 0.95, 0.12, [creamD, creamD, cream, cream, plank, cream], X0 + L / 2, top + 0.5, -0.35));
    this.bld.add(box(L + 0.1, 0.08, 0.2, creamD, X0 + L / 2, top + 1.0, -0.35));
    this.bld.add(box(L, 0.05, 0.8, toon("#b0562a"), X0 + L / 2, top + 0.02, -0.55));
    const sign = toon("#ffffff", signTex(5.2, 0.86, "RABBITS")); sign.map!.wrapS = sign.map!.wrapT = THREE.ClampToEdgeWrapping;
    this.bld.add(box(5.2, 0.86, 0.04, [creamD, creamD, cream, cream, sign, cream], X0 + 3.4, top + 0.5, -0.27));
    // backdrop: trees, hills, a big barn off-screen left-front that casts the long shadow over the grass
    R.add(tree(X0 - 0.6, -3.2, 1.25), tree(X0 + 4, -7, 1.1), tree(X0 + 12, -8, 1.2), tree(X0 + 22, -7, 1.3));
    R.add(hill(-20, -70, 60, 10, 20, "#8f9a34"), hill(40, -80, 70, 14, 20, "#86953a"));
    // long soft shadow over the near grass (bottom-left of the frame): stacked translucent polygons = soft edge
    for (let k = 0; k < 5; k++) {
      const o = k * 0.12, sh = new THREE.Shape();
      sh.moveTo(-4, -9.8); sh.lineTo(-4, -4.4 + o); sh.lineTo(-0.3 - o, -5.0 + o * 0.4); sh.lineTo(2.7 - o, -9.8);
      const m = new THREE.Mesh(new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#2e2406", transparent: true, opacity: 0.17, depthWrite: false }));
      m.position.y = 0.02 + k * 0.002; m.renderOrder = 1 + k; R.add(m);
    }
  }
  /** door open amount 0..1 per (module, row) */
  setDoors(f: number) {
    for (const d of this.doors) {
      const t0 = doorOpenAt(d.m, d.r);
      const u = Math.max(0, Math.min(1, (f - t0) / 7));
      const k = u < 1 ? 1 - Math.pow(1 - u, 3) : 1;
      d.g.rotation.y = -1.95 * k + (u >= 1 ? Math.sin((f - t0 - 7) * 0.9) * 0.08 * Math.exp(-(f - t0 - 7) * 0.25) : 0);
    }
  }
}
export const doorOpenAt = (m: number, r: number) => 26 + ((m * 7 + r * 3) % 11) * 1.4;

// ======================= 2. the camp (tent, picnic table, flags) =======================
export class Camp {
  root = new THREE.Group();
  constructor() {
    const R = this.root, X = CAMP_X;
    R.add(ground(grassTex("grassG", "#a9b136", "#7d8a1e", "#cfd052", "#8fa02a"), X, 200));
    // big red tent behind-left
    const tent = new THREE.Group(); tent.position.set(X - 2.2, 0, -4.6); R.add(tent);
    const tw = toon("#ffffff", rep(tentTex(), 2, 1));
    tent.add(box(3.4, 2.1, 3.2, [tw, tw, toon("#f3dcdc"), tw, tw, tw], 0, 1.05, 0));
    const roof = mesh(new THREE.ConeGeometry(2.75, 1.9, 4, 1), toon("#e6402c"), 0, 2.1 + 0.95, 0); roof.rotation.y = Math.PI / 4; tent.add(roof);
    tent.add(box(0.9, 1.7, 0.05, toon("#d8352a"), 0.4, 0.85, 1.62));
    tent.add(cyl(0.03, 0.03, 1.2, toon("#5a3a2a"), 0, 4.0, 0, 8));
    const flagM = toon("#ffffff", flagTex(), { side: THREE.DoubleSide });
    const flag = (x: number, y: number, z: number, h: number) => {
      R.add(cyl(0.025, 0.025, h, toon("#6a4a32"), x, h / 2, z, 8));
      const f = mesh(new THREE.PlaneGeometry(0.55, 0.36), flagM, x + 0.28, h - 0.2, z, false); R.add(f);
    };
    flag(X - 2.2, 3.4, -4.6, 4.6); flag(X - 0.3, 0, -3.2, 2.6); flag(X + 2.8, 0, -5.5, 2.9); flag(X + 6.5, 0, -4.2, 2.6);
    // second tent further right
    const t2 = new THREE.Group(); t2.position.set(X + 5.5, 0, -9); R.add(t2);
    t2.add(box(3, 2, 3, [tw, tw, tw, tw, tw, tw], 0, 1, 0));
    const r2 = mesh(new THREE.ConeGeometry(2.4, 1.7, 4, 1), toon("#e6402c"), 0, 2.85, 0); r2.rotation.y = Math.PI / 4; t2.add(r2);
    // picnic table with food
    const tab = new THREE.Group(); tab.position.set(X - 1.15, 0, -1.7); R.add(tab);
    const cloth = toon("#f6e6ee");
    tab.add(box(2.3, 0.07, 1.0, cloth, 0, 0.86, 0), box(2.32, 0.24, 1.02, cloth, 0, 0.74, 0));
    for (const [lx, lz] of [[-1.0, -0.4], [1.0, -0.4], [-1.0, 0.4], [1.0, 0.4]]) tab.add(box(0.08, 0.62, 0.08, toon("#8a5a34"), lx, 0.31, lz));
    tab.add(cyl(0.2, 0.2, 0.13, toon("#f48aac"), -0.35, 0.96, 0.05, 28), cyl(0.14, 0.14, 0.11, toon("#fbe6ee"), -0.35, 1.08, 0.05, 28), ball(0.04, 0.04, 0.04, toon("#e02a3a"), -0.35, 1.16, 0.05));
    for (let i = 0; i < 5; i++) tab.add(ball(0.06, 0.06, 0.06, toon("#e0352e"), 0.15 + i * 0.11, 0.95, 0.25 - (i % 2) * 0.1));
    tab.add(ball(0.2, 0.11, 0.13, toon("#c86a3a"), 0.6, 0.97, -0.15));
    for (const bx of [0.95, 0.85]) tab.add(cyl(0.04, 0.04, 0.28, toon("#2f6a3a"), bx, 1.03, -0.3, 12));
    tab.add(cyl(0.13, 0.13, 0.02, toon("#ffffff"), 0.2, 0.9, -0.2, 24));
    // drum, fence, trees, hills
    const drum = new THREE.Group(); drum.position.set(X + 2.2, 0, -2.2); R.add(drum);
    drum.add(cyl(0.24, 0.24, 0.34, toon("#3050b4"), 0, 0.17, 0, 28), cyl(0.255, 0.255, 0.05, toon("#d8352a"), 0, 0.33, 0, 28), cyl(0.255, 0.255, 0.05, toon("#d8352a"), 0, 0.02, 0, 28));
    const fence = toon("#f2ece6");
    for (let i = 0; i < 6; i++) R.add(box(0.08, 0.9, 0.08, fence, X + 1.6 + i * 0.7, 0.45, -3.0));
    R.add(box(3.6, 0.07, 0.05, fence, X + 3.35, 0.7, -3.0), box(3.6, 0.07, 0.05, fence, X + 3.35, 0.4, -3.0));
    R.add(tree(X + 1.6, -6.5, 1.15), tree(X + 4.8, -4.6, 1.0, "#78a238"), tree(X - 5.5, -8, 1.2), tree(X + 9, -3.5, 1.1, "#78a238"), tree(X + 13, -6, 1.2), tree(X + 6.5, -12, 1.3));
    R.add(hill(X - 10, -60, 50, 9, 18, "#93a03a"), hill(X + 40, -70, 60, 13, 20, "#8a983a"));
  }
}

// ======================= 3. the carriage =======================
const wheel = (r: number) => {
  const g = new THREE.Group();
  const rim = toon("#e39a3a"), hub = toon("#4a3020");
  g.add(mesh(new THREE.TorusGeometry(r, 0.045, 10, 48), rim));
  g.add(mesh(new THREE.TorusGeometry(r - 0.07, 0.022, 8, 48), rim));
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2, s = mesh(new THREE.CylinderGeometry(0.02, 0.024, 1, 8), rim);
    between(s, { x: 0, y: 0, z: 0 }, { x: Math.cos(a) * (r - 0.05), y: Math.sin(a) * (r - 0.05), z: 0 }); s.scale.x = s.scale.z = 1; g.add(s);
  }
  const h = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.16, 20), hub); h.rotation.x = Math.PI / 2; g.add(h);
  const c = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 16), rim); c.rotation.x = Math.PI / 2; g.add(c);
  return g;
};
export class Carriage {
  root = new THREE.Group(); horse = new THREE.Group(); wheels: THREE.Group[] = [];
  constructor() {
    const R = this.root, X = CARR_X;
    R.add(ground(grassTex("grassC", "#a2ae36", "#7a8a1e", "#c8cc4c", "#8b9c2a"), X, 220));
    const road = mesh(new THREE.PlaneGeometry(3.2, 60).rotateX(-Math.PI / 2), toon("#ffffff", rep(dirtTex(), 2, 30)), X - 1, 0.012, 2, false);
    road.rotation.y = 0.75; road.receiveShadow = true; R.add(road);
    const road2 = mesh(new THREE.PlaneGeometry(2.2, 60).rotateX(-Math.PI / 2), toon("#ffffff", rep(dirtTex(), 2, 30)), X + 2, 0.011, -6, false);
    road2.rotation.y = -1.25; R.add(road2);
    // body
    const C = new THREE.Group(); C.position.set(X + 0.5, 0, -0.3); C.scale.setScalar(CARR_K); R.add(C);
    const navy = toon("#2c2b52"), navyD = toon("#22213f");
    const front = toon("#ffffff", rep(panelTex(), 5.2, 1)), side = toon("#ffffff", rep(panelTex(), 3, 1));
    const BW = 2.6, BH = 1.55, BD = 1.5, B0 = 0.78;
    C.add(box(BW, BH, BD, [side, side, navy, navy, front, front], 0, B0 + BH / 2, 0));
    C.add(box(BW + 0.08, 0.06, BD + 0.08, toon("#f2e2c6"), 0, B0 + BH - 0.2, 0));
    C.add(box(BW + 0.08, 0.12, BD + 0.08, toon("#ea8a2a"), 0, B0 + BH - 0.11, 0));
    C.add(box(BW + 0.16, 0.08, BD + 0.16, navyD, 0, B0 + BH + 0.0, 0));
    C.add(box(BW + 0.04, 0.08, BD + 0.04, toon("#ea8a2a"), 0, B0 + 0.04, 0));
    // door: dark recess near the left end of the front face + step
    C.add(box(0.66, 1.3, 0.04, toon("#15142a"), -0.82, B0 + 0.68, BD / 2 + 0.01));
    C.add(box(0.72, 0.05, 0.05, toon("#ea8a2a"), -0.82, B0 + 1.35, BD / 2 + 0.02));
    C.add(box(0.6, 0.06, 0.3, navyD, -0.82, B0 - 0.2, BD / 2 + 0.12));
    C.add(box(BW + 0.5, 0.12, 0.9, navyD, 0, B0 - 0.08, 0));
    for (const [wx, wr] of [[-0.95, 0.56], [1.0, 0.7]] as const) for (const wz of [BD / 2 + 0.12, -BD / 2 - 0.12]) {
      const w = wheel(wr); w.position.set(wx, wr, wz); C.add(w); this.wheels.push(w);
    }
    for (const wz of [0.3, -0.3]) { const s = mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 8), toon("#6a4428")); between(s, { x: -1.3, y: 0.75, z: wz }, { x: -3.0, y: 0.95, z: wz }); s.scale.x = s.scale.z = 1; C.add(s); }
    // horse (facing -x), white with brown mane
    const H = this.horse; H.position.set(X - 3.2, 0, -0.5); H.scale.setScalar(CARR_K); R.add(H);
    const wh = toon("#f6efe8"), mane = toon("#7c3a22"), hoof = toon("#3a2a24"), strap = toon("#8a2a22");
    const seg = (m: THREE.Material, r: number, a: [number, number, number], b: [number, number, number]) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), len = A.distanceTo(B);
      const s = mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len), 6, 14), m);
      s.position.copy(A).add(B).multiplyScalar(0.5); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize());
      H.add(s); return s;
    };
    H.add(ball(0.55, 0.32, 0.3, wh, 0, 1.12, 0, 32));
    seg(wh, 0.17, [-0.4, 1.25, 0], [-0.62, 1.78, 0]);
    seg(wh, 0.13, [-0.66, 1.86, 0], [-0.92, 1.62, 0]);
    for (const ez of [-0.07, 0.07]) H.add(mesh(new THREE.ConeGeometry(0.05, 0.16, 10), wh, -0.6, 2.04, ez));
    for (let i = 0; i < 6; i++) H.add(ball(0.07, 0.11, 0.06, mane, -0.4 - i * 0.045 + 0.06, 1.38 + i * 0.11, 0, 12));
    for (const [lx, lz] of [[-0.38, 0.16], [-0.38, -0.16], [0.38, 0.16], [0.38, -0.16]]) { seg(wh, 0.065, [lx, 1.0, lz], [lx, 0.12, lz]); H.add(ball(0.075, 0.06, 0.08, hoof, lx, 0.06, lz, 12)); }
    seg(mane, 0.07, [0.52, 1.2, 0], [0.7, 0.75, 0]);
    H.add(mesh(new THREE.TorusGeometry(0.31, 0.03, 8, 32), strap, -0.18, 1.12, 0));
    (H.children[H.children.length - 1] as THREE.Mesh).rotation.y = Math.PI / 2;
    H.add(ball(0.03, 0.03, 0.03, toon("#1a1420"), -0.82, 1.78, 0.1, 10));
    // trees + hills
    R.add(tree(X - 1.9, -3.6, 1.15, "#6e9a32"), tree(X - 0.6, -4.4, 1.05, "#79a636"), tree(X + 4.5, -7, 1.2), tree(X - 7, -9, 1.3), tree(X + 9, -5, 1.1));
    R.add(hill(X - 25, -45, 40, 9, 16, "#8a9a3a"), hill(X + 15, -55, 45, 12, 18, "#7f8f34"), hill(X + 60, -60, 50, 10, 20, "#8a9a3a"));
  }
}

// Mundo de «La Guerra de los Emús»: cielo azul (atardecer en la toma 5) por elevación, nubes-rayita, sol con sombras,
// el campo, la manada, los soldados, el granjero, la ametralladora y el camión. pose(shot, t, cam) es pura del plano y
// del cuadro (t fraccional para el desenfoque de movimiento), igual que ../napoleon/world.ts.
import * as THREE from "three";
import { NOINK, noInkFallback } from "../alejandro/ink";
import { untone } from "../alejandro/shade";
import { hh, streakTex, clamp01, smooth, lerp, ball, toon } from "../napoleon/kit";
import { Flock, peck } from "./emu";
import { Person, ARRIBA, FIRME, SENALA, MANOS, CARGA, SENTADO, slouchHat } from "./person";
import { Field, MachineGun, Truck, X1, X2, X3, X4, X5 } from "./sets";
import { camAt, dofAt, HERO3, TRUCK, BUMP, V3 } from "./story";

export type Variant = { bad?: boolean; camJitter?: number };

const DIA = { c: ["#e6eef4", "#bfe0f6", "#8ccaf0", "#5aaee8", "#3f94dc"], e: [0, 4, 12, 28, 55] };
const TARDE = { c: ["#ffd29a", "#f8a878", "#e88a8a", "#b678a8", "#7a6aa8"], e: [0, 4, 12, 28, 55] };

export class World {
  root = new THREE.Group();
  private skyMat: THREE.ShaderMaterial; private clouds = new THREE.Group();
  private sun = new THREE.DirectionalLight("#fff6e6", 2.6); private hemi = new THREE.HemisphereLight("#e8f2ff", "#c8a050", 1.0);
  field = new Field(); flock = new Flock(220);
  farmer = new Person("granjero", "farmer", "#f0b894", "#6a4a2a");
  sold = [new Person("soldado", "s1", "#f2c4a2", "#5a3424"), new Person("soldado", "s2", "#e8b48e", "#2a1e18"), new Person("soldado", "s3", "#f4ceb0", "#8a5a2a")];
  officer = new Person("oficial", "of", "#f0c09c", "#4a2e1e");
  mg = new MachineGun(true); mgTruck = new MachineGun(false); truck = new Truck(); flyingHat = slouchHat();
  hill = ball(7, 1.7, 4.2, toon("#d8a440"), X5 + 2.4, -0.25, -8.5, 48);
  fog = new THREE.Fog(untone("#cfe4f2"), 40, 260);
  constructor(private v: Variant = {}) {
    const R = this.root;
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { c: { value: DIA.c.map((h) => untone(h)) }, e: { value: DIA.e.map((d) => (d * Math.PI) / 180) } },
      vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c[5]; uniform float e[5]; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0)); vec3 col = c[0];
          for (int i = 1; i < 5; i++) col = mix(col, c[i], smoothstep(e[i-1], e[i], el));
          gl_FragColor = vec4(col, 1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 48, 24), this.skyMat);
    sky.renderOrder = -1; sky.frustumCulled = false; sky.layers.set(NOINK);
    this.clouds.add(sky);
    for (let i = 0; i < 22; i++) {
      const az = (i / 22) * Math.PI * 2 + hh(i, 3) * 0.3, el = (8 + hh(i, 4) * 30) * (Math.PI / 180), d = 500;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: streakTex(i % 6), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.15, 1.15, 1.15) }));
      const w = 260 + hh(i, 5) * 300;
      m.position.set(Math.sin(az) * Math.cos(el) * d, Math.sin(el) * d, -Math.cos(az) * Math.cos(el) * d);
      m.scale.set(w, w / 3, 1); m.lookAt(0, 0, 0); m.rotateZ((hh(i, 6) - 0.5) * 0.25);
      m.layers.set(NOINK); m.renderOrder = 0; this.clouds.add(m);
    }
    R.add(this.clouds);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096);
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.03;
    R.add(this.sun, this.sun.target, this.hemi);
    // huecos en el trigo donde van personas y la ametralladora en primer plano
    this.field.clear(X1 - 1.4, X1 + 0.4, 0.6, 2.6);
    this.field.clear(X2 - 1.8, X2 + 1.8, -1.6, 1.4);
    this.field.clear(X5 - 0.8, X5 + 1.4, 0.0, 2.6);
    R.add(this.field.root, this.hill, this.farmer.root, this.officer.root, this.mg.root, this.truck.root, this.flyingHat);
    for (const s of this.sold) R.add(s.root);
    this.truck.body.add(this.mgTruck.root); this.mgTruck.root.position.set(-0.7, 0.42, 0); this.mgTruck.root.rotation.y = -Math.PI / 2;
    for (const o of this.flock.all()) R.add(o);
    noInkFallback(R);
  }

  private setSun(target: V3, dir: V3, half: number) {
    const d = new THREE.Vector3(...dir).normalize();
    this.sun.target.position.set(...target);
    this.sun.position.set(target[0] + d.x * 60, target[1] + d.y * 60, target[2] + d.z * 60);
    const c = this.sun.shadow.camera as THREE.OrthographicCamera;
    c.left = -half; c.right = half; c.top = half; c.bottom = -half; c.near = 1; c.far = 140; c.updateProjectionMatrix();
  }
  private setSky(p: typeof DIA) { (this.skyMat.uniforms.c.value as THREE.Color[]).forEach((c, i) => untone(p.c[i], c)); }

  pose(shot: number, t: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    scene.fog = this.fog;
    const F = this.flock; F.begin();
    const show = (o: THREE.Object3D, v: boolean) => { o.visible = v; };
    show(this.farmer.root, shot === 1); show(this.officer.root, shot === 2); show(this.mg.root, shot === 2);
    show(this.truck.root, shot === 4); show(this.hill, shot === 5); show(this.flyingHat, false);
    this.sold.forEach((s) => { show(s.root, shot === 2 || shot === 5 || (shot === 4 && s === this.sold[0])); s.hat.visible = true; });
    const tarde = shot === 5;
    this.setSky(tarde ? TARDE : DIA);
    this.sun.color.set(tarde ? "#ffc890" : "#fff6e6"); this.sun.intensity = tarde ? 2.2 : 2.6;
    this.hemi.color.set(tarde ? "#ffd8c0" : "#e8f2ff");
    (this.fog.color as THREE.Color).copy(untone(tarde ? "#f6c0a0" : "#cfe4f2"));

    if (shot === 1) this.shot1(t);
    else if (shot === 2) this.shot2(t);
    else if (shot === 3) this.shot3(t);
    else if (shot === 4) this.shot4(t);
    else this.shot5(t);
    F.end();

    const c = camAt(shot, t);
    cam.position.set(...c.pos); cam.lookAt(new THREE.Vector3(...c.look));
    cam.fov = c.fov; cam.near = 0.12; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    this.clouds.position.copy(cam.position);
    return dofAt(shot, t);
  }

  // ---------- 1: picoteando el trigo; el granjero desesperado ----------
  private shot1(t: number) {
    this.setSun([X1, 0, -3], [-0.5, 0.75, 0.6], 18);
    this.farmer.pose({ x: X1 - 0.5, y: 0, z: 1.6, yaw: 0.25, ...ARRIBA(t / 30), cara: "grito", headYaw: 0.1 * Math.sin(t * 0.2), lean: -0.04 });
    for (let i = 0; i < 60; i++) {
      const x = X1 - 6 + hh(i, 1) * 12, z = -1.5 - hh(i, 2) * 11;
      if (Math.abs(x - (X1 - 0.5)) < 1.0 && z > -2.5) continue;
      const p = peck(t / 30 * (0.5 + hh(i, 3) * 0.5) + hh(i, 4));
      this.flock.add({ x, z, yaw: hh(i, 5) * 6.28, s: 0.92 + hh(i, 6) * 0.2, col: Math.floor(hh(i, 7) * 6), neck: p.neck, pitch: p.pitch });
    }
  }

  // ---------- 2: arman la ametralladora (cámara baja) ----------
  private shot2(t: number) {
    this.setSun([X2, 0, 0], [-0.6, 0.6, 0.7], 10);
    const s = t / 30;
    this.mg.root.position.set(X2, 0, 0.25); this.mg.root.rotation.y = 0.35;
    const [a, b, c] = this.sold;
    a.pose({ x: X2 - 0.15, y: 0, z: -0.55, yaw: 0.35, ...MANOS(0.92, s, 0.48), cara: "serio", lean: 0.12 });
    // el de la izquierda pone el cargador de tambor (lo sostiene arriba y baja)
    const put = smooth((t - 170) / 30);
    b.pose({ x: X2 - 0.85, y: 0, z: -0.05, yaw: 0.9, ...MANOS(lerp(1.3, 1.05, put), s, 0.4), cara: "serio" });
    c.pose({ x: X2 + 0.7, y: 0, z: -0.3, yaw: -0.4, ...MANOS(0.55, s * 1.3, 0.4), cara: "serio", lean: 0.25 });
    this.officer.pose({ x: X2 + 1.05, y: 0, z: -1.1, yaw: -0.45, ...SENALA(s), cara: "serio", headPitch: -0.12 });
  }

  // ---------- 3: la manada se dispersa; la cámara sigue a un emú ----------
  private shot3(t: number) {
    const h = HERO3(t), s = (t - 240) / 30;
    this.setSun([h.x, 0, -1], [-0.5, 0.75, 0.6], 16);
    this.flock.add({ x: h.x, z: h.z, yaw: Math.PI / 2, s: 1.05, col: 2, run: s * 15, runK: 1 });
    for (let i = 0; i < 70; i++) {
      const a = (hh(i, 21) - 0.5) * Math.PI * 1.7, v = 6 + hh(i, 22) * 5;    // direcciones abiertas en abanico, casi todas hacia +x
      const x0 = X3 - 2 + hh(i, 23) * 6, z0 = -2.5 - hh(i, 24) * 6;
      const go = Math.max(0, s - hh(i, 25) * 0.25);
      const x = x0 + Math.cos(a) * v * go, z = z0 + Math.sin(a) * v * go * 0.6;
      if (z > -1.9) continue;
      this.flock.add({ x, z, yaw: Math.atan2(Math.cos(a), Math.sin(a) * 0.6), s: 0.92 + hh(i, 26) * 0.18, col: Math.floor(hh(i, 27) * 6), run: go > 0 ? s * (13 + hh(i, 28) * 4) + hh(i, 29) * 6 : undefined, runK: go > 0 ? 1 : 0 });
    }
  }

  // ---------- 4: el camión no los alcanza ----------
  private shot4(t: number) {
    const tr = TRUCK(t), s = (t - 375) / 30;
    this.setSun([tr.x + 2, 0, -1], [-0.4, 0.75, 0.6], 16);
    const bump = t >= BUMP ? Math.exp(-(t - BUMP) / 5) * Math.sin((t - BUMP) * 0.9) : 0;
    const shake = 0.025 * Math.sin(t * 2.1) + 0.015 * Math.sin(t * 3.7);
    this.truck.root.position.set(tr.x, Math.max(0, 0.12 * bump) + Math.abs(shake) * 0.6, tr.z);
    this.truck.body.rotation.set(0.04 * Math.sin(t * 1.3), 0, 0.03 * Math.sin(t * 1.7) + 0.12 * bump);
    for (const w of this.truck.wheels) w.rotation.z = -(tr.x - X4) / 0.42;
    // el soldado de atrás, sentado con la ametralladora; en el bache se le vuela el sombrero
    const sd = this.sold[0];
    const bp = new THREE.Vector3(-1.3, 0.45, 0).applyEuler(this.truck.body.rotation).add(this.truck.root.position).add(new THREE.Vector3(0, 0.42, 0));
    sd.pose({ x: bp.x, y: bp.y - 0.05, z: bp.z, yaw: Math.PI / 2, ...SENTADO(t / 30), cara: t >= BUMP ? "susto" : "serio", lean: 0.1 * bump, roll: this.truck.body.rotation.z });
    if (t >= BUMP + 2) {
      sd.hat.visible = false;
      const u = (t - BUMP - 2) / 30, H = this.flyingHat; H.visible = u < 1.4;
      H.position.set(bp.x + 1.6 * u * 30 / 30 - 2.2 * u, bp.y + 1.55 + 2.4 * u - 4.9 * u * u, bp.z + 0.3 * u);
      H.rotation.set(5 * u, 2 * u, 7 * u);
    }
    for (let i = 0; i < 26; i++) {
      const lane = hh(i, 31) < 0.85 ? -1.7 - hh(i, 32) * 4.5 : 1.9 + hh(i, 33) * 0.6;
      const v = 8.2 + hh(i, 34) * 2.6, x = X4 - 6 - hh(i, 35) * 8 + v * s;
      this.flock.add({ x, z: lane, yaw: Math.PI / 2, s: 0.95 + hh(i, 36) * 0.15, col: Math.floor(hh(i, 37) * 6), run: s * (15 + hh(i, 38) * 3) + hh(i, 39) * 6 });
    }
  }

  // ---------- 5: se retiran; los emús posan en la loma al atardecer ----------
  private shot5(t: number) {
    const s = (t - 510) / 30;
    this.setSun([X5, 0, -4], [-0.85, 0.32, -0.35], 18);
    // soldados chiquitos a lo lejos, cargando la ametralladora, tristes
    this.sold.forEach((p, i) => p.pose({ x: X5 - 3 - i * 1.0 - 0.9 * s, y: 0, z: -15 - i * 0.4, yaw: -Math.PI / 2, ...CARGA(s * 7 + i), cara: "triste", lean: 0.12 }));
    // emús orgullosos en la loma (pecho fuera, cuello derecho)
    const H = (x: number, z: number) => Math.max(0, 1.7 * Math.sqrt(Math.max(0, 1 - ((x - X5 - 2.4) / 7) ** 2 - ((z + 8.5) / 4.2) ** 2)) - 0.25);
    for (let i = 0; i < 9; i++) {
      const x = X5 - 1.5 + i * 0.95 + (hh(i, 41) - 0.5) * 0.4, z = -7.8 + (hh(i, 42) - 0.5) * 1.4;
      this.flock.add({ x, y: H(x, z), z, yaw: -0.4 + (hh(i, 43) - 0.5) * 0.8, s: 1.0, col: Math.floor(hh(i, 44) * 6), neck: -0.05, pitch: -0.12 + 0.03 * Math.sin(t * 0.1 + i), neckYaw: 0.15 * Math.sin(t * 0.05 + i) });
    }
    // el de primer plano: de perfil y luego voltea a la cámara, presumido
    const turn = smooth((t - 580) / 18);
    this.flock.add({ x: X5 + 0.35, z: 1.0, yaw: -1.25 + 0.5 * turn, s: 1.05, col: 2, neck: 0.05 - 0.12 * turn, pitch: -0.15, neckYaw: 0.75 * turn, lid: 0.9 * smooth((t - 596) / 8) });
    void clamp01;
  }
}

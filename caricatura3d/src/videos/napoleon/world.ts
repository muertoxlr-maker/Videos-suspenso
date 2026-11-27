// Mundo del cartoon: cielo rosa por elevación, nubes-rayita crema, sol con sombras, los 3 escenarios, Napoleón y
// los conejos. pose(shot, t, cam) es una función pura del plano y del cuadro (t fraccional para el desenfoque).
import * as THREE from "three";
import { NOINK, noInkFallback } from "../alejandro/ink";
import { untone } from "../alejandro/shade";
import { hh, streakTex, clamp01, smooth, lerp } from "./kit";
import { Swarm, hop } from "./rabbits";
import { Napo, PANIC, RUN, DOOR, NapPose } from "./napo";
import { Cages, Camp, Carriage, CAGE, CAMP_X, CARR_X, doorOpenAt } from "./sets";
import { camAt, dofAt, runX, runZ, DOOR_P, RUN4_A, V3 } from "./story";

export type Variant = { bad?: boolean; camJitter?: number };

const SKY = { c: ["#f6c0a8", "#f2acc2", "#ec98d0", "#dc8ad6", "#c884d6"], e: [0, 4, 12, 28, 55] };

export class World {
  root = new THREE.Group();
  private skyMat: THREE.ShaderMaterial; private clouds = new THREE.Group();
  private sun = new THREE.DirectionalLight("#fff1e0", 2.5); private hemi = new THREE.HemisphereLight("#ffe2dc", "#c0a860", 0.95);
  cages = new Cages(); camp = new Camp(); carriage = new Carriage(); napo: Napo; swarm: Swarm;
  fog = new THREE.Fog(untone("#efb2b8"), 40, 260);
  constructor(private v: Variant = {}) {
    const R = this.root;
    this.napo = new Napo(!!v.bad); this.swarm = new Swarm(1500, !!v.bad);
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { c: { value: SKY.c.map((h) => untone(h)) }, e: { value: SKY.e.map((d) => (d * Math.PI) / 180) } },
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
      const az = (i / 22) * Math.PI * 2 + hh(i, 3) * 0.3, el = (6 + hh(i, 4) * 34) * (Math.PI / 180), d = 500;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: streakTex(i % 6), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.0, 1.0, 1.0) }));
      const w = 260 + hh(i, 5) * 300;
      m.position.set(Math.sin(az) * Math.cos(el) * d, Math.sin(el) * d, -Math.cos(az) * Math.cos(el) * d);
      m.scale.set(w, w / 3, 1); m.lookAt(0, 0, 0); m.rotateZ((hh(i, 6) - 0.5) * 0.25);
      m.layers.set(NOINK); m.renderOrder = 0; this.clouds.add(m);
    }
    R.add(this.clouds);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096);
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.03;
    R.add(this.sun, this.sun.target, this.hemi);
    R.add(this.cages.root, this.camp.root, this.carriage.root, this.napo.root, this.swarm.fur, this.swarm.det);
    noInkFallback(R);
  }

  private setSun(target: V3, dir: V3, half: number) {
    const d = new THREE.Vector3(...dir).normalize();
    this.sun.target.position.set(...target);
    this.sun.position.set(target[0] + d.x * 60, target[1] + d.y * 60, target[2] + d.z * 60);
    const c = this.sun.shadow.camera as THREE.OrthographicCamera;
    c.left = -half; c.right = half; c.top = half; c.bottom = -half; c.near = 1; c.far = 140; c.updateProjectionMatrix();
  }

  /** pose everything for shot `shot` at (fractional) frame t; returns the depth-of-field settings */
  pose(shot: number, t: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    scene.fog = this.fog;
    this.cages.root.visible = shot === 1; this.camp.root.visible = shot === 2 || shot === 3; this.carriage.root.visible = shot === 4;
    this.napo.root.visible = shot !== 1;
    const S = this.swarm; S.begin();
    let nap: V3 = [0, 0, 0];
    if (shot === 1) {
      this.setSun([-2, 0, 6], [-0.45, 0.62, 0.85], 22);
      this.cages.setDoors(t);
      this.rabbits1(t);
    } else if (shot === 2) {
      this.setSun([CAMP_X, 0, -1], [-0.9, 0.55, 0.4], 10);
      const turn = smooth((t - 108) / 12);
      const p = PANIC(t / 30);
      const tgt = { armR: [[-0.235, 0.98, 0.02], [-0.33, 0.78, 0.1], [-0.28, 0.66, 0.22]], armL: [[0.235, 0.98, 0.02], [0.36, 1.1, 0.2], [0.17, 1.32, 0.3]] } as const;
      const mix = (a: NapPose["armR"], b: readonly (readonly number[])[]) => a.map((q, i) => q.map((v, j) => lerp(v, b[i][j], turn))) as NapPose["armR"];
      this.napo.pose({ x: CAMP_X, y: 0, z: 0, yaw: -0.55 * turn, ...p, armR: mix(p.armR, tgt.armR), armL: mix(p.armL, tgt.armL), headYaw: -0.25 * turn, headRoll: 0.08 * turn, lean: 0.05 * turn });
      nap = [CAMP_X, 0, 0];
      if (t > 112) this.rabbits3(t, 0.4);
    } else if (shot === 3) {
      this.setSun([runX(t), 0, -1], [-0.6, 0.7, 0.7], 12);
      const x = runX(t), z = runZ(t);
      this.napo.pose({ x, y: 0, z, yaw: 0.95, ...RUN((t - 110) * 0.55), headYaw: -0.25, lean: 0.12 });
      nap = [x, 0, z];
      this.rabbits3(t, 1);
    } else {
      this.setSun([CARR_X, 0, 1.5], [-0.55, 0.72, 0.7], 15);
      nap = this.nap4(t);
      this.rabbits4(t);
    }
    S.end();
    // camera
    const c = camAt(shot, t), j = this.v.camJitter ?? 0;
    const look = new THREE.Vector3(...c.look);
    cam.position.set(...c.pos);
    if (j) { // "round 1" test pictures: an orbit around the target, a bit higher (a different, worse camera)
      const d = cam.position.clone().sub(look); const L = d.length();
      d.applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.32 * j); d.y += 0.18 * Math.abs(j) * L; d.setLength(L * (1 + 0.15 * j));
      cam.position.copy(look).add(d);
    }
    if (c.yaw) { const d = look.clone().sub(cam.position).applyAxisAngle(new THREE.Vector3(0, 1, 0), c.yaw); look.copy(cam.position).add(d); }
    cam.lookAt(look);
    cam.fov = c.fov; cam.near = 0.12; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    this.clouds.position.copy(cam.position);
    return dofAt(shot, t, nap);
  }

  // ---------------- shot 4: Napoleon to the carriage door ----------------
  private nap4(t: number): V3 {
    const N = this.napo;
    if (t < 160) {
      const u = clamp01((t - 140) / 20);
      const x = lerp(RUN4_A.x, DOOR_P.x - 0.05, u), z = lerp(RUN4_A.z, DOOR_P.z + 0.1, u);
      N.pose({ x, y: 0, z, yaw: 2.2, ...RUN((t - 140) * 0.6), headYaw: 0.9, lean: 0.15 });
      return [x, 0, z];
    }
    if (t < 168) {
      const u = smooth((t - 160) / 8);
      const x = lerp(DOOR_P.x - 0.05, DOOR_P.x, u), z = lerp(DOOR_P.z + 0.1, DOOR_P.z, u), y = DOOR_P.y * u + Math.sin(Math.PI * u) * 0.25;
      const r = RUN((t - 140) * 0.6, 1 - u), d = DOOR(t / 30);
      const mx = (a: NapPose["armR"], b: NapPose["armR"]) => a.map((q, i) => q.map((v, k) => lerp(v, b[i][k], u))) as NapPose["armR"];
      N.pose({ x, y, z, yaw: lerp(2.2, 0.15, u), armR: mx(r.armR, d.armR), armL: mx(r.armL, d.armL), legR: mx(r.legR, d.legR), legL: mx(r.legL, d.legL), headYaw: lerp(0.9, 0.1, u), lean: lerp(0.15, -0.04, u) });
      return [x, y, z];
    }
    N.pose({ x: DOOR_P.x, y: DOOR_P.y, z: DOOR_P.z, yaw: 0.15, ...DOOR(t / 30), headYaw: 0.1 + 0.08 * Math.sin(t * 0.21), headPitch: -0.06, headRoll: 0.05 * Math.sin(t * 0.33), lean: -0.04 });
    return [DOOR_P.x, DOOR_P.y, DOOR_P.z];
  }

  // ---------------- rabbits ----------------
  /** shot 1: sitting in the cages, then out of the doors and charging the camera */
  private rabbits1(t: number) {
    const { W, H, D, BASE, N, X0, YAW } = CAGE, S = this.swarm;
    const cy = Math.cos(YAW), sy = Math.sin(YAW);
    const toW = (x: number, z: number) => [x * cy + z * sy, -x * sy + z * cy] as const;
    const camLX = 2.5;
    let id = 0;
    for (let m = 0; m < N; m++) for (let r = 0; r < 2; r++) for (let k = 0; k < 7; k++, id++) {
      const hx = X0 + m * (W + 0.06) + 0.2 + k * 0.215 + (hh(id, 1) - 0.5) * 0.06;
      const hz = -D * 0.5 + (hh(id, 2) - 0.5) * 0.3, floor = BASE + r * H + 0.035;
      const col = Math.floor(hh(id, 3) * 10), sc = 0.95 + hh(id, 4) * 0.2;
      const tl = doorOpenAt(m, r) + 5 + hh(id, 5) * 18;
      const stays = hh(id, 11) < 0.42;
      const s = stays ? -1 : (t - tl) / 30;
      if (s < 0) { // sitting, a small fidget
        const fid = Math.sin(t * 0.35 + id) * 0.08;
        const [wx, wz] = toW(hx, hz);
        S.add({ x: wx, y: floor, z: wz, yaw: YAW + fid + (hh(id, 6) - 0.5) * 0.5, s: sc, sq: 1 + 0.03 * Math.sin(t * 0.5 + id), col });
        continue;
      }
      // out of the door (0.22 s), drop to the ground, then run at the camera
      const tx = camLX + (hh(id, 7) - 0.5) * 9, tz = 12;
      const ex = hx, ez = 0.35;
      let x: number, y: number, z: number, yaw: number;
      const dx = tx - ex, dz = tz - ez, dl = Math.hypot(dx, dz);
      const v = 2.6 + hh(id, 8) * 2.0;
      if (s < 0.22) {
        const u = s / 0.22; x = hx; z = lerp(hz, ez, u); y = floor * (1 - u * u * (r ? 1 : 0)) + Math.sin(Math.PI * u) * 0.18; yaw = 0;
        if (r === 0) y = floor + Math.sin(Math.PI * u) * 0.15 - floor * u;
      } else {
        const d = v * (s - 0.22);
        x = ex + (dx / dl) * d; z = ez + (dz / dl) * d; yaw = Math.atan2(dx, dz); y = 0;
        if (z > 10.6) continue;
      }
      const hp = hop(s * 3.3 + hh(id, 9));
      const [wx, wz] = toW(x, z);
      S.add({ x: wx, y: y + hp.y, z: wz, yaw: YAW + yaw + (hh(id, 10) - 0.5) * 0.3, pitch: hp.pitch, s: sc, sq: hp.sq, col });
    }
    // extra rabbits that were already loose to the right of the frame, pouring in
    for (let i = 0; i < 160; i++, id++) {
      const t0 = 42 + hh(i, 21) * 28, s = (t - t0) / 30; if (s < 0) continue;
      const v = 2.2 + hh(i, 22) * 2, sx = -1.5 + hh(i, 23) * 15, sz = 0.3 + hh(i, 24) * 1.2;
      const tx = camLX + (hh(i, 25) - 0.5) * 8, tz = 12, dx = tx - sx, dz = tz - sz, dl = Math.hypot(dx, dz);
      const x = sx + (dx / dl) * v * s, z = sz + (dz / dl) * v * s; if (z > 10.6) continue;
      const hp = hop(s * 3.3 + hh(i, 26)); const [wx, wz] = toW(x, z);
      S.add({ x: wx, y: hp.y, z: wz, yaw: YAW + Math.atan2(dx, dz), pitch: hp.pitch, s: 0.9 + hh(i, 27) * 0.2, sq: hp.sq, col: Math.floor(hh(i, 28) * 10) });
    }
  }

  /** shots 2-3: the field around the camp, everyone stampeding to the right (+x) */
  private rabbits3(t: number, k: number) {
    const S = this.swarm, nx = runX(t), nz = runZ(t);
    const n = Math.round(300 * k);
    for (let i = 0; i < n; i++) {
      const v = 3.4 + hh(i, 31) * 2.2;
      const x0 = CAMP_X - 9 + hh(i, 32) * 13, z = -3.4 + hh(i, 33) * 5.6;
      if (z > 1.9) continue;
      const s = (t - 112) / 30, x = x0 + v * s;
      if (Math.abs(z - nz) < 0.4 && Math.abs(x - nx) < 0.6) continue;
      if (x > CAMP_X - 1.6 && x < CAMP_X - 0.6 && z < -1.2 && z > -2.2) continue; // under the table
      const hp = hop(s * 3.4 + hh(i, 34));
      S.add({ x, y: hp.y, z, yaw: Math.PI / 2 + (hh(i, 35) - 0.5) * 0.5, pitch: hp.pitch, s: 0.9 + hh(i, 36) * 0.25, sq: hp.sq, col: Math.floor(hh(i, 37) * 10) });
    }
  }

  /** shot 4: rabbits flood in from behind the camera and pile up around the carriage; a few leap after him */
  private rabbits4(t: number) {
    const S = this.swarm;
    for (let i = 0; i < 1900; i++) {
      const tx = CARR_X - 4.8 + hh(i, 41) * 9.4, tz = 0.85 + hh(i, 42) * 4.6;
      const mound = 0.12 + 0.95 * Math.exp(-(((tx - (CARR_X + 0.6)) / 3.0) ** 2) - (((tz - 2.0) / 1.8) ** 2));
      const ty = hh(i, 43) * mound;
      const ta = 157 + hh(i, 44) * 48 - (ty < 0.2 ? 6 : 0);
      const sx = tx + (hh(i, 45) - 0.5) * 2.5, sz = tz + 2.0 + hh(i, 46) * 2.5, v = 4.2 + hh(i, 47) * 1.5;
      const dist = Math.hypot(tx - sx, tz - sz), dur = (dist / v) * 30, tb = ta - dur;
      if (t < tb) continue;
      let x: number, y: number, z: number, yaw: number, pitch = 0, sq = 1;
      if (t < ta) {
        const u = (t - tb) / dur;
        x = lerp(sx, tx, u); z = lerp(sz, tz, u); const hp = hop(((t - tb) / 30) * 3.4 + hh(i, 48));
        y = ty * u * u + hp.y; yaw = Math.atan2(tx - sx, tz - sz); pitch = hp.pitch; sq = hp.sq;
      } else {
        const s = (t - ta) / 30, hp = hop(s * 2.2 + hh(i, 49), 0.06);
        x = tx + Math.sin(s * 5 + i) * 0.03; z = tz; y = ty + hp.y; sq = hp.sq; pitch = hp.pitch * 0.5;
        yaw = Math.PI + (hh(i, 50) - 0.5) * 2.4 + Math.sin(s * 3 + i) * 0.3;
      }
      // the rabbits right at the camera would fill the lens
      if (z > 9.4 && Math.abs(x - (CARR_X + 1.6)) < 0.9) continue;
      S.add({ x, y: y * 0.8, z, yaw, pitch, s: 0.6 + hh(i, 51) * 0.18, sq, col: Math.floor(hh(i, 52) * 10) });
    }
    // leapers: arcs from the pile up to the carriage roof / the door
    for (let i = 0; i < 10; i++) {
      const t0 = 172 + i * 4.5 + hh(i, 61) * 3, dur = 16; if (t < t0) continue;
      const u = Math.min(1, (t - t0) / dur);
      const sx = CARR_X - 1.2 + hh(i, 62) * 3.6, sz = 2.4 + hh(i, 63) * 2.4;
      const ex = CARR_X - 0.9 + hh(i, 64) * 3.0, ez = -0.4 + hh(i, 65) * 0.5, ey = 3.1;
      const x = lerp(sx, ex, u), z = lerp(sz, ez, u), y = lerp(0.9, ey, u) + Math.sin(Math.PI * u) * 1.1;
      S.add({ x, y, z, yaw: Math.atan2(ex - sx, ez - sz), pitch: u < 1 ? lerp(-0.6, 0.5, u) : 0, s: 0.7, sq: u < 1 ? 1.12 : 1, col: Math.floor(hh(i, 66) * 10) });
    }
    // far jumpers on the hill (top right of the frame)
    for (let i = 0; i < 5; i++) {
      const s = (t - 175 - i * 5) / 30; if (s < 0) continue;
      const x = CARR_X + 2.5 + i * 1.3 + s * 1.5, z = -9 - i * 2, hp = hop(s * 1.6 + hh(i, 71), 1.4);
      S.add({ x, y: hp.y, z, yaw: Math.PI / 2, pitch: hp.pitch, s: 1.1, sq: hp.sq, col: i % 2 ? 0 : 3 });
    }
  }
}

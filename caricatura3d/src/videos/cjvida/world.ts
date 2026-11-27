// Mundo de «Si nacieras como CJ» (prueba del gancho): cielo cálido de Los Santos, sol de tarde con sombras,
// Grove Street y el cuarto del bebé. pose(shot, t, cam) es pura del plano y del cuadro, igual que ../emus/world.ts.
import * as THREE from "three";
import { NOINK, noInkFallback } from "../alejandro/ink";
import { untone } from "../alejandro/shade";
import { hh, streakTex } from "../napoleon/kit";
import { CJ, Bebe, PARADO } from "./gente";
import { GroveStreet, Cuarto, CUARTO_X } from "./sets";
import { camAt, dofAt, V3 } from "./story";

const CIELO = { c: ["#f6dcb8", "#f2d0a8", "#bcd8ec", "#8cc0e8", "#6aa6de"], e: [0, 4, 12, 28, 55] };

export class World {
  root = new THREE.Group();
  private skyMat: THREE.ShaderMaterial; private clouds = new THREE.Group();
  private sun = new THREE.DirectionalLight("#fff0da", 2.6); private hemi = new THREE.HemisphereLight("#eef2ff", "#c8a878", 1.0);
  calle = new GroveStreet(); cuarto = new Cuarto(); cj = new CJ(); bebe = new Bebe();
  fog = new THREE.Fog(untone("#ecd8c0"), 50, 240);
  constructor() {
    const R = this.root;
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { c: { value: CIELO.c.map((h) => untone(h)) }, e: { value: CIELO.e.map((d) => (d * Math.PI) / 180) } },
      vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c[5]; uniform float e[5]; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0)); vec3 col = c[0];
          for (int i = 1; i < 5; i++) col = mix(col, c[i], smoothstep(e[i-1], e[i], el));
          gl_FragColor = vec4(col, 1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 48, 24), this.skyMat);
    sky.renderOrder = -1; sky.frustumCulled = false; sky.layers.set(NOINK); this.clouds.add(sky);
    for (let i = 0; i < 18; i++) {
      const az = (i / 18) * Math.PI * 2 + hh(i, 3) * 0.3, el = (10 + hh(i, 4) * 28) * (Math.PI / 180), d = 500;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: streakTex(i % 6), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.2, 1.15, 1.1) }));
      const w = 240 + hh(i, 5) * 280;
      m.position.set(Math.sin(az) * Math.cos(el) * d, Math.sin(el) * d, -Math.cos(az) * Math.cos(el) * d);
      m.scale.set(w, w / 3, 1); m.lookAt(0, 0, 0); m.rotateZ((hh(i, 6) - 0.5) * 0.25);
      m.layers.set(NOINK); this.clouds.add(m);
    }
    R.add(this.clouds);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.03;
    R.add(this.sun, this.sun.target, this.hemi);
    R.add(this.calle.root, this.cuarto.root, this.cj.root, this.bebe.root);
    noInkFallback(R);
  }
  private setSun(target: V3, dir: V3, half: number) {
    const d = new THREE.Vector3(...dir).normalize();
    this.sun.target.position.set(...target);
    this.sun.position.set(target[0] + d.x * 60, target[1] + d.y * 60, target[2] + d.z * 60);
    const c = this.sun.shadow.camera as THREE.OrthographicCamera;
    c.left = -half; c.right = half; c.top = half; c.bottom = -half; c.near = 1; c.far = 140; c.updateProjectionMatrix();
  }
  pose(shot: number, t: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    scene.fog = shot === 1 ? this.fog : null;
    this.calle.root.visible = shot === 1; this.cj.root.visible = shot === 1;
    this.cuarto.root.visible = shot === 2; this.bebe.root.visible = shot === 2; this.clouds.visible = shot === 1;
    if (shot === 1) {
      this.setSun([0, 0, -3], [0.55, 0.7, 0.65], 16); this.sun.intensity = 2.6; this.hemi.intensity = 1.0;
      this.cj.pose({ x: 0.1, y: 0, z: 1.4, yaw: -0.12, ...PARADO(t / 30), cara: "serio", headYaw: 0.1, headPitch: -0.04 });
    } else {
      this.setSun([CUARTO_X, 0.8, -0.6], [0.6, 0.7, 0.5], 4); this.sun.intensity = 2.0; this.hemi.intensity = 1.25;
      this.bebe.pose(CUARTO_X - 0.15, 0.56, -0.6, 0.15, t / 30, "enojo");
    }
    const c = camAt(shot, t);
    cam.position.set(...c.pos); cam.lookAt(new THREE.Vector3(...c.look));
    cam.fov = c.fov; cam.near = 0.12; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    this.clouds.position.copy(cam.position);
    return dofAt(shot, t);
  }
}

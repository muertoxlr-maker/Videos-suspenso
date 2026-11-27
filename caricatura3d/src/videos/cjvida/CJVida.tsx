// «Si nacieras como CJ»: misma cadena de render que ../emus/Emus.tsx (kit de caricaturas 3D).
// Cadena por muestra: RenderPass -> InkPass (contornos) -> lens blur (pre + main) -> AccumPass. El AccumPass promedia
// N sub-cuadros (desenfoque de movimiento real, como el del original) y las mezclas entre planos, y al final aplica
// tone map Neutral + sRGB + gradación rosa/magenta. Subtítulos en React encima del canvas.
import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame, getInputProps, delayRender, continueRender, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, EffectPass, RenderPass, Pass } from "postprocessing";
import { InkPass } from "../alejandro/ink";
import { LensBlur } from "../alejandro/lensblur";
import { World } from "./world";
import { setFlat } from "../napoleon/kit";
import { layersAt, blurAt, FPS, TOTAL } from "./story";

export const CJV_FPS = FPS;
export const CJV_TOTAL = TOTAL;

type Props = { variant?: "r1" | "final"; samples?: number; cam?: number };
const props = () => getInputProps() as Props;

const FS_VERT = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
const OUT_FRAG = /* glsl */ `
uniform sampler2D tAcc; uniform vec3 uMul; uniform vec3 uLift; uniform float uSat; uniform float uCon; uniform float uVig; uniform float uGrade;
varying vec2 vUv;
vec3 neutral(vec3 color) {
  const float sc = 0.76; const float desat = 0.15;
  float x = min(color.r, min(color.g, color.b)); float off = x < 0.08 ? x - 6.25 * x * x : 0.04; color -= off;
  float peak = max(color.r, max(color.g, color.b)); if (peak < sc) return color;
  float d = 1.0 - sc; float np = 1.0 - d * d / (peak + d - sc); color *= np / peak;
  float g = 1.0 - 1.0 / (desat * (peak - np) + 1.0); return mix(color, vec3(np), g);
}
vec3 toS(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main() {
  vec3 c = neutral(max(texture2D(tAcc, vUv).rgb, 0.0));
  vec3 s = toS(clamp(c, 0.0, 1.0)), s0 = s;
  float l = dot(s, vec3(0.2126, 0.7152, 0.0722));
  s = mix(vec3(l), s, uSat);
  s = (s - 0.5) * uCon + 0.5;
  s = s * uMul + uLift * (1.0 - s) * (1.0 - s);
  vec2 p = vUv * 2.0 - 1.0;
  s *= 1.0 - uVig * smoothstep(0.55, 1.6, length(p * vec2(1.0, 0.75)));
  gl_FragColor = vec4(clamp(mix(s0, s, uGrade), 0.0, 1.0), 1.0);
}`;

class AccumPass extends Pass {
  acc = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
  w = 1; first = true; last = true;
  private fsScene = new THREE.Scene(); private fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private quad: THREE.Mesh;
  private addMat = new THREE.ShaderMaterial({
    vertexShader: FS_VERT, fragmentShader: "uniform sampler2D tSrc; uniform float w; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(tSrc, vUv).rgb * w, w); }",
    uniforms: { tSrc: { value: null }, w: { value: 1 } }, depthTest: false, depthWrite: false, transparent: true,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation,
  });
  outMat = new THREE.ShaderMaterial({
    vertexShader: FS_VERT, fragmentShader: OUT_FRAG, depthTest: false, depthWrite: false,
    uniforms: { tAcc: { value: this.acc.texture }, uMul: { value: new THREE.Vector3(1.02, 1.0, 0.98) }, uLift: { value: new THREE.Vector3(0.05, 0.03, 0.02) },
      uSat: { value: 1.08 }, uCon: { value: 1.04 }, uVig: { value: 0.22 }, uGrade: { value: 1 } },
  });
  private clear = new THREE.Color();
  constructor() {
    super("AccumPass"); this.needsSwap = false;
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.addMat); this.quad.frustumCulled = false; this.fsScene.add(this.quad);
  }
  override setSize(w: number, h: number) { this.acc.setSize(w, h); }
  override render(renderer: THREE.WebGLRenderer, inputBuffer: THREE.WebGLRenderTarget, outputBuffer: THREE.WebGLRenderTarget) {
    const ac = renderer.autoClear; renderer.autoClear = false;
    renderer.setRenderTarget(this.acc);
    if (this.first) { renderer.getClearColor(this.clear); const a = renderer.getClearAlpha(); renderer.setClearColor(0x000000, 0); renderer.clear(true, false, false); renderer.setClearColor(this.clear, a); }
    this.quad.material = this.addMat; this.addMat.uniforms.tSrc.value = inputBuffer.texture; this.addMat.uniforms.w.value = this.w;
    renderer.render(this.fsScene, this.fsCam);
    if (this.last) { this.quad.material = this.outMat; renderer.setRenderTarget(this.renderToScreen ? null : outputBuffer); renderer.render(this.fsScene, this.fsCam); }
    renderer.autoClear = ac;
  }
}

const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();
const Inner: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera, scene, gl, size } = useThree();
  const P = props(), r1 = P.variant === "r1";
  const world = useMemo(() => { setFlat(r1); return new World(); }, [r1, P.cam]);
  const fx = useMemo(() => {
    const ink = new InkPass(scene, camera as THREE.PerspectiveCamera, r1 ? { widthNear: 2.2, widthFar: 1.4, distNear: 2, distFar: 40, color: "#1a1420" }
      : { widthNear: 4.2, widthFar: 2.6, distNear: 2, distFar: 45, color: "#1b1220", depthLo: 0.012, depthHi: 0.04, fadeNear: 120, fadeFar: 400 });
    const lens = new LensBlur({ maxCoC: 26, nearScale: 1.3 });
    const accum = new AccumPass();
    if (r1) { accum.outMat.uniforms.uGrade.value = 0.25; }
    return { ink, lens, accum };
  }, [camera, scene, r1]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const composer = useMemo(() => {
    const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType });
    c.addPass(new RenderPass(scene, camera));
    c.addPass(fx.ink);
    c.addPass(new EffectPass(camera, fx.lens.pre));
    c.addPass(new EffectPass(camera, fx.lens.main));
    c.addPass(fx.accum);
    return c;
  }, [gl, scene, camera, fx]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size.width, size.height]);
  const fr = useRef(frame); fr.current = frame;
  useFrame(() => {
    const f = fr.current, cam = camera as THREE.PerspectiveCamera;
    const layers = layersAt(f);
    const jobs: { shot: number; t: number; w: number }[] = [];
    for (const L of layers) {
      const b = blurAt(f, L.shot);
      const n = r1 ? 1 : P.samples ? Math.min(P.samples, b.n) : b.n;
      for (let k = 0; k < n; k++) jobs.push({ shot: L.shot, t: n === 1 ? f : f + ((k + 0.5) / n - 0.5) * b.shutter, w: L.w / n });
    }
    jobs.forEach((j, i) => {
      const d = world.pose(j.shot, j.t, cam, scene);
      cam.getWorldDirection(fwd); fpt.set(...d.focus);
      fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd));
      fx.lens.cInf = r1 ? 0 : d.cInf;
      fx.accum.first = i === 0; fx.accum.last = i === jobs.length - 1; fx.accum.w = j.w;
      composer.render();
    });
  }, 1);
  return <primitive object={world.root} dispose={null} />;
};

// ---------------- rótulos de la prueba (gancho) ----------------
const pop = (f: number, a: number) => { const k = Math.min(1, Math.max(0, (f - a) / 8)); return k <= 0 ? 0 : 1 + 0.15 * Math.sin(k * Math.PI) * (1 - k) + (k < 1 ? -0.3 * (1 - k) : 0); };
const Txt: React.FC<{ x: number; y: number; s: number; size: number; fill: string; font?: string; children: string }> = ({ x, y, s, size, fill, font = "MontBlack", children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <text textAnchor="middle" fontFamily={font} fontSize={size} fill={fill} stroke="#1a1220" strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">{children}</text>
  </g>
);
const Caption: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill>
    <svg width={1080} height={1920}>
      {f < 90 && <>
        <Txt x={540} y={300} s={pop(f, 4)} size={92} fill="#ffffff">SI NACIERAS</Txt>
        <Txt x={540} y={410} s={pop(f, 10)} size={92} fill="#ffffff">COMO</Txt>
        <Txt x={540} y={560} s={pop(f, 18)} size={170} fill="#5fd068">CJ</Txt>
        <Txt x={800} y={1180} s={pop(f, 40)} size={56} fill="#ffffff" font="PopSB">← (ese eres tú)</Txt>
      </>}
      {f >= 90 && <>
        <Txt x={540} y={420} s={pop(f, 100)} size={200} fill="#ffffff">0 AÑOS</Txt>
        <Txt x={540} y={1500} s={pop(f, 112)} size={64} fill="#ffffff" font="PopSB">¿Pero ahora? Eres un bebé.</Txt>
      </>}
    </svg>
  </AbsoluteFill>
);

const useFonts = () => {
  const [ready, setReady] = useState(false);
  const [h] = useState(() => delayRender("cj fonts"));
  useEffect(() => {
    const fonts = [new FontFace("PopSB", `url(${staticFile("fonts/Poppins-SemiBold.ttf")})`), new FontFace("MontBlack", `url(${staticFile("fonts/MontserratBlack.ttf")})`)];
    Promise.all(fonts.map((x) => x.load())).then((fs) => { fs.forEach((x) => (document.fonts as unknown as { add: (f: FontFace) => void }).add(x)); })
      .catch((e) => console.error("fonts", e)).finally(() => { setReady(true); continueRender(h); });
  }, [h]);
  return ready;
};

export const CJVida: React.FC = () => {
  const f = useCurrentFrame();
  const ready = useFonts();
  const P = props();
  return (
    <AbsoluteFill style={{ background: "#bcd8ec" }}>
      {ready && (
        <ThreeCanvas width={1080} height={1920} shadows flat
          gl={{ antialias: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: true }} camera={{ fov: 50, near: 0.12, far: 1500 }}>
          <Inner frame={f} />
        </ThreeCanvas>
      )}
      {(P as { captions?: boolean }).captions !== false && <Caption f={f} />}
    </AbsoluteFill>
  );
};

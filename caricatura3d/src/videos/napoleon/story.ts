// Línea de tiempo del cartoon (30 fps), copiada cuadro a cuadro del original (105.25–112.65 s, 222 cuadros):
//   0–84   jaulas «RABBITS» (casi fija, empuje lento); 74–84 barrido rápido a la derecha con desenfoque
//   82–122 Napoleón en primer plano, brazos arriba; llega frenando el barrido; 110–122 gira y empieza a correr
//   120–142 la cámara lo sigue corriendo a la derecha entre conejos (carpa y mesa detrás)
//   140–225 carruaje: corre a la puerta (142–156), sube (156–166), en la puerta; los conejos se amontonan; la cámara sube
import { CAMP_X, CARR_X } from "./sets";
import { smooth, smoother, lerp, clamp01 } from "./kit";

export const FPS = 30;
export const TOTAL = 225;
export type V3 = [number, number, number];

export const XF = [{ a: 82, b: 85, from: 1, to: 2 }, { a: 120, b: 123, from: 2, to: 3 }, { a: 140, b: 143, from: 3, to: 4 }];
const SPAN: Record<number, [number, number]> = { 1: [0, 85], 2: [82, 123], 3: [120, 143], 4: [140, 1e9] };
export const layersAt = (f: number): { shot: number; w: number }[] => {
  for (const x of XF) if (f >= x.a && f < x.b) { const a = (f - x.a + 1) / (x.b - x.a + 1); return [{ shot: x.from, w: 1 - a }, { shot: x.to, w: a }]; }
  for (const s of [1, 2, 3, 4]) if (f >= SPAN[s][0] && f < SPAN[s][1]) return [{ shot: s, w: 1 }];
  return [{ shot: 4, w: 1 }];
};
/** motion-blur samples and shutter (in frames) per output frame */
export const blurAt = (f: number, shot: number) => {
  if (shot === 1 && f >= 75) return { n: 16, shutter: 1.0 };
  if (shot === 2 && f < 90) return { n: 16, shutter: 1.0 };
  if (shot === 2 && f >= 112) return { n: 10, shutter: 0.8 };
  if (shot === 3) return { n: 10, shutter: 0.9 };
  if (shot === 4 && f < 168) return { n: 10, shutter: 0.8 };
  return { n: 7, shutter: 0.7 };
};

// ---------------- captions (Spanish), frames ----------------
export const WORDS: { a: number; b: number; w: string }[] = [
  { a: 0, b: 6, w: "cuando" }, { a: 6, b: 28, w: "las jaulas" }, { a: 28, b: 53, w: "se abrieron," }, { a: 53, b: 70, w: "cargaron" },
  { a: 70, b: 83, w: "directo" }, { a: 83, b: 115, w: "contra Napoleón." }, { a: 115, b: 135, w: "Corrió" }, { a: 135, b: 144, w: "a su" },
  { a: 144, b: 173, w: "carruaje." }, { a: 173, b: 185, w: "Algunos" }, { a: 185, b: 195, w: "saltaron" }, { a: 195, b: 226, w: "tras él" },
];

// ---------------- Napoleon path ----------------
export const N2 = { x: CAMP_X, z: 0 };
export const runX = (t: number) => CAMP_X - 0.45 + 3.6 * ((t - 120) / 30);
export const runZ = (t: number) => -0.15 - 0.3 * clamp01((t - 120) / 23);
export const DOOR_P = { x: CARR_X - 0.57, y: 0.79, z: 0.92 };
export const RUN4_A = { x: CARR_X - 2.7, z: 5.6 };

// ---------------- cameras ----------------
export type Cam = { pos: V3; look: V3; fov: number; yaw?: number };
const L3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const camAt = (shot: number, t: number): Cam => {
  if (shot === 1) {
    const u = clamp01(t / 76);
    const pos = L3([-0.25, 1.15, 10.6], [0.0, 1.18, 10.1], smooth(u));
    const look = L3([1.3, 1.3, 0], [1.5, 1.32, 0], smooth(u));
    const w = Math.max(0, t - 76) / 8;
    return { pos, look, fov: 50, yaw: -0.8 * Math.pow(w, 2.3) };
  }
  if (shot === 2) {
    const X = CAMP_X;
    const u = smooth((t - 86) / 28);
    const pos = L3([X + 0.05, 1.3, 2.15], [X + 0.02, 1.33, 2.0], u);
    const look: V3 = [X - 0.01, 1.08, 0];
    const tin = clamp01((t - 82) / 4);
    let yaw = 0.48 * Math.pow(1 - tin, 2.5);
    const turn = smoother((t - 110) / 13);
    yaw += 0.06 * turn;
    pos[2] -= 0.12 * turn;
    return { pos, look, fov: 50, yaw };
  }
  if (shot === 3) {
    const x = runX(t), z = runZ(t);
    return { pos: [x - 0.5, 1.45, z + 2.35], look: [x - 0.3, 1.05, z], fov: 52 };
  }
  const u = smoother((t - 150) / 70), c = smoother((t - 140) / 26);
  // framed around the carriage centre (x + 0.5, z - 0.3), everything x1.3 (CARR_K)
  const K = 1.3, cx = CARR_X + 0.5, cz = -0.3, sc = (p: V3): V3 => [cx + K * (p[0] - cx), K * p[1], cz + K * (p[2] - cz)];
  const pos = sc(L3([CARR_X + 1.35, 1.75, 8.7], [CARR_X + 1.15, 2.75, 7.7], u));
  pos[0] -= 0.3 * (1 - c);
  const look = sc(L3([CARR_X - 0.65, 0.5, 0], [CARR_X - 0.55, 1.25, 0], u));
  return { pos, look, fov: 47 };
};

/** depth of field per shot: focus point + blur at infinity (px at 1080x1920) */
export const dofAt = (shot: number, t: number, nap: V3): { focus: V3; cInf: number } => {
  if (shot === 1) return { focus: [1.8, 1.3, 0], cInf: 1.5 };
  if (shot === 2) return { focus: [nap[0], 1.45, nap[2] + 0.2], cInf: 9 };
  if (shot === 3) return { focus: [nap[0], 1.3, nap[2]], cInf: 8 };
  return { focus: [nap[0], nap[1] + 1.3, nap[2]], cInf: 5 };
};

export { smooth, smoother, lerp, clamp01 };

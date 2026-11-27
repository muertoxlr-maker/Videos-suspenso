// «Si nacieras como CJ» — prueba del gancho (30 fps, 6 s = 180 cuadros):
//  1   0–90   CJ adulto en Grove Street, frente a su casa, brazos cruzados; la cámara se acerca despacio
//  2  90–180  «¿Pero ahora? Eres un bebé»: bebé CJ en su cuna, en el cuarto de la casa
import { smooth, smoother, lerp, clamp01 } from "../napoleon/kit";
import { CUARTO_X } from "./sets";

export const FPS = 30;
export const TOTAL = 180;
export type V3 = [number, number, number];
export const CUTS = [0, 90, TOTAL];
export const layersAt = (f: number): { shot: number; w: number }[] => [{ shot: f < 90 ? 1 : 2, w: 1 }];
export const blurAt = (_f: number, _shot: number) => ({ n: 1, shutter: 0.6 });

export type Cam = { pos: V3; look: V3; fov: number };
const L3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const camAt = (shot: number, t: number): Cam => {
  if (shot === 1) { const u = smooth(t / 90); return { pos: L3([0.55, 1.15, 5.6], [0.4, 1.15, 4.9], u), look: [0.1, 1.75, -2], fov: 44 }; }
  const u = smoother((t - 90) / 90);
  return { pos: L3([CUARTO_X + 0.25, 1.6, 1.9], [CUARTO_X + 0.2, 1.5, 1.45], u), look: [CUARTO_X - 0.1, 0.75, -0.6], fov: 40 };
};
export const dofAt = (shot: number, _t: number): { focus: V3; cInf: number } =>
  shot === 1 ? { focus: [0.1, 1.3, 1.4], cInf: 7 } : { focus: [CUARTO_X, 0.8, -0.5], cInf: 5 };
export { smooth, smoother, lerp, clamp01 };

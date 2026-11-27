// Línea de tiempo de «La Guerra de los Emús» (30 fps, 22 s = 660 cuadros), cámaras, desenfoque y subtítulos.
//  1   0–135  campo de trigo, manada picoteando, granjero con los brazos arriba; la cámara se acerca despacio
//  2 135–240  soldados arman la ametralladora en tripié, oficial con bigote; cámara baja, heroica
//  3 240–375  la manada se dispersa corriendo a 50 km/h; la cámara sigue a un emú (mucho desenfoque)
//  4 375–510  camión de los 30 con la ametralladora; los emús lo rebasan; bache y se le vuela el sombrero al soldado
//  5 510–660  atardecer: los soldados se van tristes; los emús posan en la loma; uno voltea a la cámara, presumido
import { smooth, smoother, lerp, clamp01 } from "../napoleon/kit";
import { X1, X2, X3, X4, X5 } from "./sets";

export const FPS = 30;
export const TOTAL = 660;
export type V3 = [number, number, number];

export const CUTS = [0, 135, 240, 375, 510, TOTAL];
export const XF = [135, 240, 375, 510].map((c, i) => ({ a: c - 2, b: c + 1, from: i + 1, to: i + 2 }));
export const layersAt = (f: number): { shot: number; w: number }[] => {
  for (const x of XF) if (f >= x.a && f < x.b) { const a = (f - x.a + 1) / (x.b - x.a + 1); return [{ shot: x.from, w: 1 - a }, { shot: x.to, w: a }]; }
  for (let s = 1; s <= 5; s++) if (f >= CUTS[s - 1] && f < CUTS[s]) return [{ shot: s, w: 1 }];
  return [{ shot: 5, w: 1 }];
};
/** muestras de desenfoque de movimiento y obturador (en cuadros) */
export const blurAt = (_f: number, shot: number) => {
  if (shot === 3) return { n: 8, shutter: 1.0 };
  if (shot === 4) return { n: 6, shutter: 0.9 };
  return { n: 3, shutter: 0.6 };
};

export const WORDS: { a: number; b: number; w: string }[] = [
  { a: 0, b: 16, w: "En 1932," }, { a: 16, b: 40, w: "Australia" }, { a: 40, b: 58, w: "le declaró" }, { a: 58, b: 84, w: "la guerra…" },
  { a: 92, b: 108, w: "a los" }, { a: 108, b: 135, w: "emús." },
  { a: 135, b: 162, w: "Mandaron" }, { a: 162, b: 190, w: "soldados" }, { a: 190, b: 240, w: "con ametralladoras." },
  { a: 240, b: 254, w: "Pero" }, { a: 254, b: 272, w: "los emús" }, { a: 272, b: 300, w: "se separaban" }, { a: 300, b: 322, w: "y corrían" },
  { a: 322, b: 344, w: "a 50" }, { a: 344, b: 375, w: "por hora." },
  { a: 375, b: 392, w: "Le subieron" }, { a: 392, b: 420, w: "la ametralladora" }, { a: 420, b: 450, w: "a un camión…" },
  { a: 458, b: 476, w: "y ni" }, { a: 476, b: 510, w: "así." },
  { a: 510, b: 528, w: "Al mes," }, { a: 528, b: 552, w: "el ejército" }, { a: 552, b: 582, w: "se retiró." },
  { a: 588, b: 612, w: "Ganaron" }, { a: 612, b: 660, w: "los emús." },
];

// ---------- trayectorias ----------
export const HERO3 = (t: number) => ({ x: X3 + 9 * ((t - 240) / 30) - 1, z: -1.2 });
export const TRUCK = (t: number) => ({ x: X4 + 5.2 * ((t - 375) / 30), z: 0 });
export const BUMP = 452;
export const CAM4X = (t: number) => { const s = (t - 375) / 30, sb = (BUMP - 375) / 30; return TRUCK(t).x + 0.4 + 0.2 * s + (s > sb ? 0.75 * (s - sb) * (s - sb) / (1 + 0.3 * (s - sb)) : 0); };

// ---------- cámaras ----------
export type Cam = { pos: V3; look: V3; fov: number };
const L3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const camAt = (shot: number, t: number): Cam => {
  if (shot === 1) {
    const u = smooth(t / 135);
    return { pos: L3([X1 + 0.5, 1.6, 7.6], [X1 + 0.35, 1.5, 6.0], u), look: L3([X1 - 0.1, 1.05, -3], [X1 - 0.15, 1.05, -3], u), fov: 50 };
  }
  if (shot === 2) {
    const u = smoother((t - 135) / 105);
    return { pos: L3([X2 + 0.35, 0.38, 4.4], [X2 + 0.25, 0.35, 3.8], u), look: [X2 - 0.05, 1.15, -0.6], fov: 52 };
  }
  if (shot === 3) {
    const h = HERO3(t), lead = 0.6 * clamp01((t - 240) / 10);
    return { pos: [h.x - 0.4, 1.35, h.z + 4.6], look: [h.x + lead, 0.95, h.z], fov: 50 };
  }
  if (shot === 4) {
    const cx = CAM4X(t);
    return { pos: [cx, 2.1, 11.2], look: [cx + 0.5, 1.25, -1.2], fov: 50 };
  }
  const u = smooth((t - 510) / 150);
  return { pos: L3([X5 + 0.7, 1.25, 5.8], [X5 + 0.6, 1.3, 5.0], u), look: [X5 + 0.6, 1.5, -3], fov: 46 };
};

/** profundidad de campo por toma: punto de foco + desenfoque al infinito (px a 1080x1920) */
export const dofAt = (shot: number, t: number): { focus: V3; cInf: number } => {
  if (shot === 1) return { focus: [X1 - 0.5, 1.2, 1.6], cInf: 3 };
  if (shot === 2) return { focus: [X2, 1.1, 0], cInf: 8 };
  if (shot === 3) { const h = HERO3(t); return { focus: [h.x, 1.1, h.z], cInf: 7 }; }
  if (shot === 4) { const tr = TRUCK(t); return { focus: [tr.x, 1.0, 0], cInf: 4 }; }
  return { focus: [X5 + 0.35, 1.4, 1.0], cInf: 6 };
};

export { smooth, smoother, lerp, clamp01 };

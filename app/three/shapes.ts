import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const COLORS = { orange: "#ff6426", peach: "#ffb184", navy: "#1a2350", blue: "#3557e8", white: "#ffffff", sand: "#ffe9dc" } as const;
export type Tint = keyof typeof COLORS;

const cache = new Map<Tint, THREE.MeshPhysicalMaterial>();
/** Glossy, moulded-plastic look shared by every object. */
export function paint(tint: Tint) {
  let m = cache.get(tint);
  if (!m) {
    m = new THREE.MeshPhysicalMaterial({ color: COLORS[tint], roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.16, envMapIntensity: tint === "white" ? 0.75 : 1 });
    cache.set(tint, m);
  }
  return m;
}

type V2 = [number, number];
const mesh = (g: THREE.BufferGeometry, t: Tint, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(g, paint(t));
  m.position.set(x, y, z);
  return m;
};
const group = (...items: THREE.Object3D[]) => new THREE.Group().add(...items);
const box = (w: number, h: number, d: number, r = 0.08) => new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const ball = (r: number) => new THREE.SphereGeometry(r, 32, 24);

/** A rounded stroke through a list of points, like a line drawn in clay. */
function stroke(points: V2[], r: number) {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 1; i < points.length; i++) {
    const a = new THREE.Vector3(...points[i - 1]!, 0), b = new THREE.Vector3(...points[i]!, 0);
    const dir = b.clone().sub(a), g = new THREE.CapsuleGeometry(r, dir.length(), 10, 20);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()));
    g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, 0);
    parts.push(g);
  }
  return mergeGeometries(parts)!;
}
function curve(points: V2[], r: number) {
  const path = new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal");
  const [s, e] = [path.getPoint(0), path.getPoint(1)];
  const plain = (g: THREE.BufferGeometry) => g;
  return mergeGeometries([plain(new THREE.TubeGeometry(path, 64, r, 18)), ball(r).translate(s.x, s.y, 0), ball(r).translate(e.x, e.y, 0)])!;
}
function slab(shape: THREE.Shape, depth: number, bevel = 0.06) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 28 });
  g.translate(0, 0, -depth / 2);
  return g;
}
function roundRect(w: number, h: number, r: number) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export function knight(tint: Tint = "white", accent: Tint = "orange") {
  const s = new THREE.Shape();
  s.moveTo(33, -37); s.lineTo(14, -37);
  s.bezierCurveTo(13.5, -32.5, 20, -30.5, 21, -24.6);
  s.bezierCurveTo(18.6, -26.4, 16, -27.4, 13.2, -28.2);
  s.bezierCurveTo(10.8, -28.9, 8.6, -27.4, 8.2, -25.2);
  s.bezierCurveTo(7.8, -23.2, 9.6, -21.8, 10.6, -19.8);
  s.bezierCurveTo(12.2, -15.4, 13.8, -12.6, 17.8, -10.2);
  s.bezierCurveTo(20.4, -8.6, 24, -8.4, 27, -10.4);
  s.bezierCurveTo(34.5, -15, 36, -26, 33, -37);
  const mane = new THREE.Shape();
  mane.moveTo(19.4, -6.4);
  mane.bezierCurveTo(31, -4.6, 40.5, -16, 36.4, -35);
  mane.lineTo(30, -35); mane.bezierCurveTo(33, -22, 28, -12, 19.4, -12); mane.closePath();
  const fit = (g: THREE.BufferGeometry) => { g.translate(-23, 22, 0); g.scale(0.046, 0.046, 0.046); return g; };
  const eyeTint: Tint = tint === "navy" ? "white" : "navy";
  const side = (z: number) => {
    const ear = mesh(new THREE.ConeGeometry(0.085, 0.27, 24), tint, -0.18, 0.64, z * 0.62);
    ear.rotation.set(z * 0.5, 0, 0.16);
    return [mesh(ball(0.055), eyeTint, -0.29, 0.38, z), mesh(ball(0.03), eyeTint, -0.6, -0.14, z * 0.92), ear];
  };
  const base = new THREE.LatheGeometry([[0, 0], [0.7, 0], [0.76, 0.05], [0.76, 0.16], [0.7, 0.22], [0.6, 0.26], [0.57, 0.34], [0.5, 0.38], [0, 0.38]].map(([x, y]) => new THREE.Vector2(x, y)), 56);
  return group(mesh(fit(slab(s, 6.4, 1.7)), tint, 0.02, 0.1), mesh(fit(slab(mane, 2.2, 0.9)), accent, 0.02, 0.1), mesh(base, accent, 0, -1.03), ...side(0.215), ...side(-0.215));
}
export const angles = () => group(mesh(stroke([[-0.5, 0.62], [-1.12, 0], [-0.5, -0.62]], 0.15), "orange"), mesh(stroke([[0.22, 0.78], [-0.22, -0.78]], 0.15), "white"), mesh(stroke([[0.5, 0.62], [1.12, 0], [0.5, -0.62]], 0.15), "orange"));
export const braces = (t: Tint = "blue") => {
  const v = (x: number, y: number) => new THREE.Vector3(x, y, 0);
  const half = (d: 1 | -1) => {
    const path = new THREE.CurvePath<THREE.Vector3>();
    path.add(new THREE.CubicBezierCurve3(v(0.34 * d, 0.88), v(0.86 * d, 0.92), v(0.44 * d, 0.08), v(0.98 * d, 0)));
    path.add(new THREE.CubicBezierCurve3(v(0.98 * d, 0), v(0.44 * d, -0.08), v(0.86 * d, -0.92), v(0.34 * d, -0.88)));
    return mergeGeometries([new THREE.TubeGeometry(path as unknown as THREE.Curve<THREE.Vector3>, 90, 0.13, 20), ball(0.13).translate(0.34 * d, 0.88, 0), ball(0.13).translate(0.34 * d, -0.88, 0), ball(0.13).translate(0.98 * d, 0, 0)])!;
  };
  return group(mesh(half(-1), t), mesh(half(1), t), mesh(ball(0.17), "orange"));
};
export function database(a: Tint = "blue", b: Tint = "white") {
  const disc = () => new THREE.LatheGeometry([[0, -0.2], [0.62, -0.2], [0.7, -0.17], [0.73, -0.1], [0.73, 0.1], [0.7, 0.17], [0.62, 0.2], [0, 0.2]].map(([x, y]) => new THREE.Vector2(x, y)), 56);
  const light = (y: number) => mesh(ball(0.055), "orange", 0.3, y, 0.67);
  return group(mesh(disc(), a, 0, 0.5), mesh(disc(), b, 0, 0), mesh(disc(), a, 0, -0.5), light(0.5), light(0), light(-0.5));
}
export function orbiters() {
  const g = group(mesh(ball(0.22), "orange"));
  for (let i = 0; i < 3; i++) { const r = mesh(new THREE.TorusGeometry(0.92, 0.065, 18, 72), i === 1 ? "white" : "blue"); r.scale.y = 0.4; const h = new THREE.Group().add(r); h.rotation.z = (i * Math.PI) / 3; g.add(h); }
  return g;
}
export function chat(t: Tint = "orange", dots: Tint = "white") {
  const s = roundRect(1.7, 1.15, 0.36), tail = new THREE.Shape();
  tail.moveTo(-0.55, -0.4); tail.lineTo(-0.62, -0.98); tail.lineTo(-0.02, -0.5); tail.closePath();
  return group(mesh(slab(s, 0.3, 0.09), t), mesh(slab(tail, 0.26, 0.07), t), ...[-0.42, 0, 0.42].map((x) => mesh(ball(0.12), dots, x, 0, 0.25)));
}
export function shield() {
  const s = (k: number) => { const p = new THREE.Shape(); p.moveTo(0, 1.05 * k); p.bezierCurveTo(0.35 * k, 0.82 * k, 0.65 * k, 0.75 * k, 0.88 * k, 0.74 * k); p.bezierCurveTo(0.95 * k, -0.2 * k, 0.55 * k, -0.8 * k, 0, -1.08 * k); p.bezierCurveTo(-0.55 * k, -0.8 * k, -0.95 * k, -0.2 * k, -0.88 * k, 0.74 * k); p.bezierCurveTo(-0.65 * k, 0.75 * k, -0.35 * k, 0.82 * k, 0, 1.05 * k); return p; };
  return group(mesh(slab(s(1), 0.2, 0.09), "blue"), mesh(slab(s(0.76), 0.14, 0.06), "white", 0, 0, 0.16), mesh(stroke([[-0.32, 0.02], [-0.08, -0.24], [0.36, 0.3]], 0.095), "orange", 0, 0, 0.33));
}
export function plane(t: Tint = "white") {
  const tri = (p: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g; };
  const m = (g: THREE.BufferGeometry, c: Tint) => { const k = paint(c).clone(); k.side = THREE.DoubleSide; return new THREE.Mesh(g, k); };
  return group(m(tri([1.25, 0, 0, -0.95, 0.12, 0.85, -0.62, 0.05, 0.12]), t), m(tri([1.25, 0, 0, -0.62, 0.05, -0.12, -0.95, 0.12, -0.85]), t), m(tri([1.25, 0, 0, -0.62, 0.05, 0.12, -0.66, -0.42, 0]), "peach"), m(tri([1.25, 0, 0, -0.66, -0.42, 0, -0.62, 0.05, -0.12]), "orange"));
}
export function browserWindow() {
  const bar = (x: number, y: number, w: number, t: Tint) => mesh(box(w, 0.13, 0.1, 0.05), t, x, y, 0.16);
  return group(mesh(box(2.3, 1.6, 0.2, 0.09), "white"), mesh(box(2.3, 0.34, 0.24, 0.09), "navy", 0, 0.64), ...[-0.95, -0.78, -0.61].map((x, i) => mesh(ball(0.055), (["orange", "peach", "blue"] as const)[i]!, x, 0.64, 0.13)), mesh(box(0.86, 0.78, 0.14, 0.07), "orange", -0.56, -0.17, 0.14), bar(0.45, 0.16, 0.95, "blue"), bar(0.36, -0.1, 0.77, "peach"), bar(0.45, -0.36, 0.95, "peach"));
}
export function gear(t: Tint = "orange") {
  const s = new THREE.Shape(), n = 9;
  for (let i = 0; i < n * 4; i++) { const a = (i / (n * 4)) * Math.PI * 2, r = i % 4 < 2 ? 0.86 : 0.64; const p: V2 = [Math.cos(a) * r, Math.sin(a) * r]; if (i) s.lineTo(...p); else s.moveTo(...p); }
  const h = new THREE.Path(); h.absarc(0, 0, 0.28, 0, Math.PI * 2, true); s.holes.push(h);
  return group(mesh(slab(s, 0.26, 0.07), t));
}
export function robot() {
  return group(mesh(box(1.55, 1.2, 1.05, 0.36), "white"), mesh(box(1.18, 0.62, 0.2, 0.24), "navy", 0, 0.02, 0.5), mesh(ball(0.12), "orange", -0.27, 0.02, 0.6), mesh(ball(0.12), "orange", 0.27, 0.02, 0.6), mesh(new THREE.CapsuleGeometry(0.05, 0.28, 8, 16), "navy", 0, 0.76), mesh(ball(0.14), "orange", 0, 1), mesh(new THREE.CapsuleGeometry(0.13, 0.26, 8, 20), "blue", -0.86, 0), mesh(new THREE.CapsuleGeometry(0.13, 0.26, 8, 20), "blue", 0.86, 0), mesh(box(0.95, 0.42, 0.75, 0.2), "blue", 0, -0.88));
}
export function pen() {
  const nib = new THREE.ConeGeometry(0.34, 0.62, 40); nib.rotateX(Math.PI);
  const body = group(mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.3, 40), "orange", 0, 0.62), mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.2, 40), "white", 0, 0.02), mesh(nib, "peach", 0, -0.38), mesh(ball(0.07), "navy", 0, -0.68), mesh(ball(0.34), "navy", 0, 1.27));
  body.rotation.z = -0.62; body.position.set(-0.12, 0.05, 0.3);
  const path = mesh(curve([[-1.1, -0.72], [-0.6, -0.98], [0.1, -0.72], [0.55, -0.35], [1.1, -0.5]], 0.07), "blue");
  return group(body, path, mesh(box(0.26, 0.26, 0.26, 0.05), "white", -1.1, -0.72), mesh(box(0.26, 0.26, 0.26, 0.05), "white", 1.1, -0.5));
}
export function envelope() {
  return group(mesh(box(1.7, 1.12, 0.22, 0.1), "white"), mesh(stroke([[-0.7, 0.4], [0, -0.1], [0.7, 0.4]], 0.07), "orange", 0, 0, 0.12));
}
export function funnel() {
  const f = new THREE.LatheGeometry([[0.16, -0.95], [0.2, -0.95], [0.22, -0.3], [0.95, 0.5], [1, 0.62], [0.93, 0.66], [0.86, 0.56], [0.16, -0.22]].map(([x, y]) => new THREE.Vector2(x, y)), 64);
  const k = new THREE.Mesh(f, paint("blue").clone()); k.material.side = THREE.DoubleSide;
  return group(k, mesh(ball(0.2), "orange", -0.35, 0.72, 0.1), mesh(ball(0.2), "white", 0.12, 0.8, 0.3), mesh(ball(0.2), "peach", 0.45, 0.74, -0.1), mesh(ball(0.2), "white", 0.05, 1.22, 0), mesh(ball(0.2), "orange", 0.62, 1.28, 0.1), mesh(ball(0.17), "orange", 0, -1.22));
}
export function tree() {
  const folder = (x: number, y: number, t: Tint, k = 1) => { const g = group(mesh(box(0.78, 0.54, 0.16, 0.07), t), mesh(box(0.36, 0.16, 0.16, 0.06), t, -0.2, 0.27)); g.position.set(x, y, 0.1); g.scale.setScalar(k); return g; };
  return group(mesh(stroke([[0, 0.85], [-0.85, 0]], 0.05), "white"), mesh(stroke([[0, 0.85], [0.85, 0]], 0.05), "white"), mesh(stroke([[-0.85, 0], [-1.25, -0.85]], 0.05), "white"), mesh(stroke([[-0.85, 0], [-0.35, -0.85]], 0.05), "white"), mesh(stroke([[0.85, 0], [0.85, -0.85]], 0.05), "white"), folder(0, 0.85, "orange", 1.15), folder(-0.85, 0, "blue"), folder(0.85, 0, "blue"), folder(-1.25, -0.85, "peach", 0.85), folder(-0.35, -0.85, "peach", 0.85), folder(0.85, -0.85, "peach", 0.85));
}
export function blocks() {
  const g = new THREE.Group(), put = (cells: V2[], t: Tint) => cells.forEach(([x, y]) => g.add(mesh(box(0.48, 0.48, 0.48, 0.07), t, (x - 2.5) * 0.5, (y - 2.4) * 0.5)));
  put([[0, 0], [1, 0], [2, 0], [1, 1]], "blue"); put([[3, 0], [4, 0], [3, 1], [4, 1]], "peach"); put([[0, 1], [0, 2], [0, 3]], "white"); put([[5, 0], [5, 1], [5, 2]], "white");
  const fall = new THREE.Group(); [[2, 4], [2, 3], [2, 5], [3, 3]].forEach(([x, y]) => fall.add(mesh(box(0.48, 0.48, 0.48, 0.07), "orange", (x! - 2.5) * 0.5, (y! - 2.4) * 0.5))); fall.position.y = -0.12; g.add(fall);
  return g;
}
export function maze() {
  const w = (p: V2[]) => mesh(stroke(p, 0.09), "blue");
  const g = group(w([[-1.3, 0.95], [1.3, 0.95]]), w([[-1.3, -0.95], [1.3, -0.95]]), w([[-1.3, 0.95], [-1.3, 0.25]]), w([[-1.3, -0.95], [-1.3, -0.25]]), w([[1.3, 0.95], [1.3, 0.25]]), w([[1.3, -0.95], [1.3, -0.25]]), w([[-0.75, 0.5], [-0.2, 0.5]]), w([[0.35, 0.5], [0.8, 0.5], [0.8, 0]]), w([[-0.75, 0], [-0.75, -0.5], [-0.2, -0.5]]), w([[0.35, -0.5], [0.8, -0.5]]));
  for (let x = -1; x <= 1.01; x += 0.34) g.add(mesh(ball(0.065), "white", x, 0.74), mesh(ball(0.065), "white", x, -0.74));
  for (let x = -0.3; x <= 0.5; x += 0.3) g.add(mesh(ball(0.065), "white", x, 0.02));
  g.add(mesh(ball(0.19), "orange", -1.05, 0.02, 0.05)); g.rotation.x = -0.7;
  return new THREE.Group().add(g);
}
export function rocket() {
  const body = new THREE.LatheGeometry([[0, 1.25], [0.13, 1.1], [0.3, 0.75], [0.4, 0.3], [0.4, -0.3], [0.3, -0.72], [0, -0.74]].map(([x, y]) => new THREE.Vector2(x, y)), 56);
  const fin = new THREE.Shape(); fin.moveTo(0.3, 0); fin.bezierCurveTo(0.65, -0.15, 0.82, -0.5, 0.8, -0.95); fin.lineTo(0.28, -0.62); fin.closePath();
  const g = group(mesh(body, "white"), mesh(new THREE.TorusGeometry(0.2, 0.05, 16, 40), "navy", 0, 0.42, 0.35), mesh(ball(0.17), "blue", 0, 0.42, 0.28), mesh(new THREE.ConeGeometry(0.24, 0.8, 32).rotateX(Math.PI), "orange", 0, -1.12), mesh(new THREE.ConeGeometry(0.13, 0.5, 32).rotateX(Math.PI), "peach", 0, -0.98, 0.14));
  for (let i = 0; i < 3; i++) { const f = mesh(slab(fin, 0.06, 0.04), "orange"); f.rotation.y = (i * Math.PI * 2) / 3 + 0.5; g.add(f); }
  g.rotation.z = -0.5; return new THREE.Group().add(g);
}

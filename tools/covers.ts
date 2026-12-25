import * as THREE from "three";
import * as S from "../app/three/shapes";
import { createStage } from "../app/three/stage";
const c = document.getElementById("c") as HTMLCanvasElement;
const st = createStage(c, 26); st.renderer.setPixelRatio(1);
const at = (o: THREE.Object3D, x: number, y: number, z: number, k = 1, rx = 0, ry = 0, rz = 0) => { const g = new THREE.Group().add(o); g.position.set(x, y, z); g.scale.setScalar(k); g.rotation.set(rx, ry, rz); return g; };
const list: Record<string, () => THREE.Object3D[]> = {
  outreach: () => [at(S.plane(), 0.5, 0.35, 0.6, 1.15, 0.5, 0.5, 0.35), at(S.envelope(), -0.95, -0.55, 0, 0.85, -0.15, 0.4, 0.12), at(S.chat("blue"), 1.45, -0.75, -0.4, 0.55, 0, -0.4, -0.08)],
  leads: () => [at(S.funnel(), 0, 0, 0, 1.05, 0.35, 0, 0.12)],
  twinguard: () => [at(S.shield(), 0, 0, 0.3, 1.15, -0.05, -0.45, 0), at(S.database("navy", "peach"), -1.75, -0.55, -0.8, 0.62, 0.3, 0.3), at(S.orbiters(), 1.75, 0.55, -0.8, 0.62, 0.3, 0.4)],
  civic: () => [at(S.chat("orange"), -0.45, 0.4, 0.3, 1.1, 0, 0.35, 0.05), at(S.chat("white", "blue"), 0.75, -0.6, 0.1, 0.8, 0, -0.35, -0.05)],
  files: () => [at(S.tree(), 0, 0, 0, 1, -0.15, 0.4)],
  blocks: () => [at(S.blocks(), 0, 0, 0, 0.98, 0.25, -0.55)],
  maze: () => [at(S.maze(), 0, 0.05, 0, 1.05, 0, 0.25)],
  rocket: () => [at(S.rocket(), 0, 0, 0, 0.98, 0.1, 0.2)],
  web: () => [at(S.browserWindow(), 0, 0, 0, 1, 0.12, -0.5, 0.04)],
  ai: () => [at(S.robot(), 0, 0, 0, 1, 0.12, -0.45)],
  backend: () => [at(S.database(), -0.25, 0, 0, 1.1, 0.4, 0), at(S.gear(), 0.85, -0.7, 0.8, 0.6, 0, -0.35)],
  design: () => [at(S.pen(), 0, 0, 0, 1, 0, -0.3)],
  send: () => [at(S.plane(), 0, 0, 0, 1.5, 0.55, 0.5, 0.38)],
  knight: () => [at(S.knight(), 0, 0, 0, 1.1, 0.1, 0.5)],
  code: () => [at(S.angles(), 0, 0, 0, 1.1, 0.1, -0.4)],
};
(window as any).names = Object.keys(list);
(window as any).shoot = (n: string, w: number, h: number) => {
  st.renderer.setSize(w, h, false); st.camera.aspect = w / h; st.camera.position.set(0, 0.3, 7.6); st.camera.lookAt(0, 0, 0); st.camera.updateProjectionMatrix();
  const o = list[n]!(); st.scene.add(...o); st.renderer.render(st.scene, st.camera); const u = c.toDataURL("image/png"); st.scene.remove(...o); return u;
};
(window as any).ready = true;

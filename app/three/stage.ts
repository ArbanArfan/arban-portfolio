import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { breathe } from "./loop";

export type Stage = { renderer: THREE.WebGLRenderer; scene: THREE.Scene; camera: THREE.PerspectiveCamera; adapt: (dt: number) => void; dispose: () => void };

function prepare(canvas: HTMLCanvasElement, fov: number) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.98;
  const scene = new THREE.Scene();
  const light = () => {
    const pmrem = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.62;
    return () => { env.dispose(); pmrem.dispose(); room.dispose(); renderer.dispose(); };
  };
  const key = new THREE.DirectionalLight("#fff4ea", 2.1), rim = new THREE.DirectionalLight("#8ea4ff", 1.2);
  key.position.set(3, 5, 6); rim.position.set(-5, 1, -3);
  scene.add(key, rim);
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
  // On slow devices, draw fewer pixels instead of dropping frames.
  let frames = 0, spent = 0, cuts = 0;
  const adapt = (dt: number) => {
    if (cuts > 2 || dt <= 0) return;
    spent += dt;
    if (++frames < 40) return;
    if (spent / frames > 0.027 && renderer.getPixelRatio() > 0.8) { renderer.setPixelRatio(renderer.getPixelRatio() * 0.72); cuts++; }
    frames = spent = 0;
  };
  return { renderer, scene, camera, adapt, light };
}

/** Renderer, soft studio light and camera. Throws when WebGL is not available. */
export function createStage(canvas: HTMLCanvasElement, fov = 28): Stage {
  const { light, ...stage } = prepare(canvas, fov);
  return { ...stage, dispose: light() };
}

/** The same stage, built in short steps so the page stays responsive on phones. */
export async function createStageInSteps(canvas: HTMLCanvasElement, fov = 28): Promise<Stage> {
  const { light, ...stage } = prepare(canvas, fov);
  await breathe();
  const dispose = light();
  await breathe();
  return { ...stage, dispose };
}

/** Compiles shaders in the background where the browser can. Elsewhere the first frame does it. */
export async function warmUp({ renderer, scene, camera }: Pick<Stage, "renderer" | "scene" | "camera">) {
  if (renderer.extensions.has("KHR_parallel_shader_compile")) await renderer.compileAsync(scene, camera);
}

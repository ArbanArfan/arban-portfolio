import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { moves, route } from "../lib/knight";
import { breathe, ease, prefersCalm, visibleLoop } from "./loop";
import { knight, paint } from "./shapes";
import { createStageInSteps, warmUp } from "./stage";

type Options = { skills: { name: string; group: string }[]; onSkill: (index: number) => void };

/** A chessboard of skills. The knight only makes legal moves. */
export async function mountBoard(canvas: HTMLCanvasElement, { skills, onSkill }: Options) {
  const { renderer, scene, camera, adapt, dispose } = await createStageInSteps(canvas, 30);
  const calm = prefersCalm();
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const lamp = new THREE.DirectionalLight("#ffffff", 1.4);
  lamp.position.set(-3, 9, 4); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.radius = 5; lamp.shadow.bias = -0.0005; lamp.shadow.normalBias = 0.03;
  Object.assign(lamp.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 });
  scene.add(lamp);

  const board = new THREE.Group();
  scene.add(board);
  const tileShape = new RoundedBoxGeometry(0.94, 0.4, 0.94, 5, 0.09);
  const pale = paint("white").clone(), deep = paint("blue").clone(), hot = paint("orange").clone();
  [pale, deep, hot].forEach((m) => { m.clearcoat = 0.5; m.roughness = 0.42; });

  function label(text: string, color: string) {
    const c = document.createElement("canvas"), g = c.getContext("2d")!;
    c.width = c.height = 256;
    g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle";
    let size = 66;
    do { g.font = `600 ${size}px Outfit, system-ui, sans-serif`; size -= 2; } while (g.measureText(text).width > 216);
    g.fillText(text, 128, 134);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false });
  }
  const face = new THREE.PlaneGeometry(0.9, 0.9).rotateX(-Math.PI / 2);
  const tiles = skills.map((s, i) => {
    const holder = new THREE.Group(), base = new THREE.Mesh(tileShape, pale);
    base.castShadow = base.receiveShadow = true; base.userData.index = i;
    const dark = label(s.name, "#1a2350"), light = label(s.name, "#ffffff"), text = new THREE.Mesh(face, dark);
    text.position.y = 0.203;
    holder.add(base, text); board.add(holder);
    return { holder, base, text, dark, light, lift: 0, even: true };
  });
  await breathe();
  const horse = knight("orange", "navy");
  horse.traverse((o) => { o.castShadow = true; });
  const rider = new THREE.Group().add(horse);
  horse.scale.setScalar(0.5); board.add(rider);

  await warmUp({ renderer, scene, camera });

  let size = { cols: 6, rows: 4 }, at = 8, from = 8, hop = 1, hover = -1, rest = 1.2, playing = !calm, group: string | null = null, intro = calm ? 1 : 0, queue: number[] = [];
  const recent: number[] = [], sway = { to: 0, at: 0 };
  const spot = (i: number) => new THREE.Vector3((i % size.cols) - (size.cols - 1) / 2, 0, Math.floor(i / size.cols) - (size.rows - 1) / 2);

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    size = width / height < 1.05 ? { cols: 4, rows: 6 } : { cols: 6, rows: 4 };
    tiles.forEach((t, i) => {
      t.holder.position.copy(spot(i));
      t.even = (Math.floor(i / size.cols) + (i % size.cols)) % 2 === 0;
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio, width < 700 ? 1.75 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const wide = size.cols === 6, need = Math.max((size.cols + 0.35) / camera.aspect, wide ? 3.9 : 5.7);
    const d = need / (2 * Math.tan(THREE.MathUtils.degToRad(15))) + 1.5;
    camera.position.set(0, d * 0.66, d * 0.75); camera.lookAt(0, 0.1, 0);
    camera.updateProjectionMatrix();
    from = at; hop = 1; queue = [];
    if (calm) draw(0, 0);
  }

  function go(to: number) { from = at; at = to; hop = 0; recent.push(to); if (recent.length > 9) recent.shift(); onSkill(to); }

  function draw(dt: number, time: number) {
    intro = Math.min(1, intro + dt / 1.5);
    if (hop < 1) hop = Math.min(1, hop + dt / (queue.length ? 0.34 : 0.62));
    else if (queue.length) go(queue.shift()!);
    else if (playing && intro === 1 && (rest -= dt) < 0) {
      const options = moves(at, size), fresh = options.filter((o) => !recent.includes(o));
      const pool = fresh.length ? fresh : options;
      go(pool[Math.floor(Math.random() * pool.length)]!); rest = 1.5;
    }
    tiles.forEach((t, i) => {
      const landed = i === at && hop > 0.85, picked = group !== null && skills[i]!.group === group;
      const goal = landed ? -0.1 : i === hover ? 0.2 : picked ? 0.3 : 0;
      t.lift += (goal - t.lift) * (calm ? 1 : Math.min(1, dt * 11));
      const drop = 1 - ease(intro * 1.9 - (i / tiles.length) * 0.9);
      t.holder.position.y = t.lift - drop * 3.2;
      t.holder.rotation.x = drop * 0.9;
      t.holder.visible = drop < 0.99;
      const mat = landed || picked ? hot : t.even ? pale : deep;
      if (t.base.material !== mat) { t.base.material = mat; t.text.material = mat === deep ? t.light : t.dark; }
    });
    const a = spot(from), b = spot(at), e = hop < 0.5 ? 2 * hop * hop : 1 - Math.pow(-2 * hop + 2, 2) / 2;
    const ground = tiles[at]!.holder.position.y;
    rider.position.lerpVectors(a, b, e);
    rider.position.y = 0.2 + 0.52 + (hop < 1 ? Math.sin(hop * Math.PI) * 1.05 : ground);
    rider.scale.y = hop < 1 ? 1 + Math.sin(hop * Math.PI) * 0.12 : 1;
    rider.visible = intro > 0.75;
    horse.rotation.y = 0.45 + (hop < 1 ? Math.sin(hop * Math.PI) * 0.5 : Math.sin(time) * 0.06);
    sway.at += (sway.to - sway.at) * Math.min(1, dt * 3);
    board.rotation.y = calm ? 0 : sway.at * 0.16 + Math.sin(time * 0.4) * 0.05;
    adapt(dt);
    renderer.render(scene, camera);
  }

  const ray = new THREE.Raycaster(), point = new THREE.Vector2();
  const pick = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    point.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(point, camera);
    return (ray.intersectObjects(tiles.map((t) => t.base))[0]?.object.userData.index as number | undefined) ?? -1;
  };
  const onMove = (e: PointerEvent) => { if (e.pointerType === "touch") return; const r = canvas.getBoundingClientRect(); sway.to = ((e.clientX - r.left) / r.width) * 2 - 1; hover = pick(e); canvas.style.cursor = hover >= 0 ? "pointer" : ""; if (calm) draw(0, 0); };
  const onLeave = () => { hover = -1; sway.to = 0; if (calm) draw(0, 0); };
  const visit = (i: number) => {
    if (i < 0 || i === at) return;
    if (calm) { from = at = i; hop = 1; onSkill(i); draw(0, 0); return; }
    queue = route(at, i, size); rest = 3.5;
  };
  const onClick = (e: MouseEvent) => visit(pick(e as PointerEvent));
  canvas.addEventListener("pointermove", onMove); canvas.addEventListener("pointerleave", onLeave); canvas.addEventListener("click", onClick);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas); resize(); onSkill(at);
  const stop = calm ? () => {} : visibleLoop(canvas, draw);
  return {
    play(on: boolean) { playing = on; },
    highlight(g: string | null) { group = g; if (calm) draw(0, 0); },
    visit,
    destroy() { stop(); ro.disconnect(); tiles.forEach((t) => { t.dark.map?.dispose(); t.light.map?.dispose(); }); dispose(); },
  };
}
export type BoardHandle = Awaited<ReturnType<typeof mountBoard>>;

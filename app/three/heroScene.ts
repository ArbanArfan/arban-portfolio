import * as THREE from "three";
import { breathe, ease, prefersCalm, visibleLoop } from "./loop";
import { angles, braces, database, knight, orbiters, paint, robot } from "./shapes";
import { createStageInSteps, warmUp } from "./stage";

const TILT = 1.24;

/**
 * Objects orbit the portrait and really pass behind it. The portrait stays a normal
 * <img> under this canvas. An invisible copy in the scene hides whatever is behind him.
 */
export async function mountHero(canvas: HTMLCanvasElement, portrait: HTMLImageElement) {
  const { renderer, scene, camera, adapt, dispose } = await createStageInSteps(canvas, 26);
  const calm = prefersCalm();

  // Drawn to a small canvas first, because a responsive <img> reports its CSS size, not its real one.
  const outline = document.createElement("canvas");
  outline.width = 512; outline.height = Math.round((512 * portrait.height) / portrait.width) || 670;
  outline.getContext("2d")!.drawImage(portrait, 0, 0, outline.width, outline.height);
  const texture = new THREE.CanvasTexture(outline);
  const mask = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: texture, alphaTest: 0.5, colorWrite: false }));
  mask.renderOrder = -1;
  scene.add(mask);

  const pivot = new THREE.Group(), orbit = new THREE.Group();
  pivot.add(orbit);
  scene.add(pivot);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.0075, 12, 200), paint("navy"));
  ring.rotation.x = Math.PI / 2;
  orbit.add(ring);

  const makers = [() => knight("navy", "orange"), angles, database, orbiters, () => braces("blue"), robot];
  const sizes = [0.165, 0.135, 0.145, 0.155, 0.145, 0.14];
  const items: { holder: THREE.Group; body: THREE.Object3D; angle: number; size: number; spin: number }[] = [];
  for (const [i, make] of makers.entries()) {
    const holder = new THREE.Group(), body = make();
    holder.add(body);
    orbit.add(holder);
    items.push({ holder, body, angle: (i / makers.length) * Math.PI * 2 + 0.55, size: sizes[i]!, spin: 0.25 + (i % 3) * 0.12 });
    await breathe();
  }
  const beads = Array.from({ length: 6 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(i % 2 ? 0.022 : 0.032, 24, 18), paint(i % 2 ? "blue" : "orange"));
    orbit.add(m);
    return { m, angle: ((i + 0.5) / 6) * Math.PI * 2 + 0.55 };
  });

  await warmUp({ renderer, scene, camera });

  let radius = 1, spin = 0.5, velocity = 0, intro = calm ? 1 : 0;
  const aim = { x: 0, y: 0 }, now = { x: 0, y: 0 };

  function resize() {
    const box = canvas.getBoundingClientRect(), img = portrait.getBoundingClientRect();
    if (!box.width || !box.height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, box.width < 700 ? 1.75 : 2));
    renderer.setSize(box.width, box.height, false);
    camera.aspect = box.width / box.height;
    camera.position.set(0, 0, 10);
    camera.updateProjectionMatrix();
    const unit = (2 * 10 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / box.height;
    const cx = (img.left + img.width / 2 - box.left - box.width / 2) * unit;
    const y = (f: number) => (box.height / 2 - (img.top - box.top + img.height * f)) * unit;
    mask.scale.set(img.width * unit, img.height * unit, 1);
    mask.position.set(cx, y(0.5), 0);
    radius = Math.min(box.width * (box.width < 700 ? 0.425 : box.width < 1100 ? 0.4 : 0.315), img.height * 0.8) * unit;
    pivot.position.set(cx, y(0.5), 0);
    if (calm) draw(0, 0);
  }

  function draw(dt: number, time: number) {
    intro = Math.min(1, intro + dt / 1.6);
    const open = ease(intro), scroll = calm ? 0 : Math.min(1, scrollY / Math.max(1, canvas.clientHeight));
    velocity *= Math.pow(0.06, dt);
    spin += dt * (0.2 + (1 - open) * 3) + velocity * dt;
    now.x += (aim.x - now.x) * Math.min(1, dt * 4);
    now.y += (aim.y - now.y) * Math.min(1, dt * 4);
    pivot.rotation.set(Math.PI / 2 - TILT + now.y * 0.1 + scroll * 0.5, now.x * 0.16, -0.13 + now.x * 0.03);
    pivot.scale.setScalar(radius * (0.25 + 0.75 * open) * (1 + scroll * 0.35));
    for (const it of items) {
      const a = it.angle + spin;
      it.holder.position.set(Math.cos(a), Math.sin(time * 0.9 + it.angle * 3) * 0.035, Math.sin(a));
      it.holder.rotation.set(-(Math.PI / 2 - TILT) * 0.6, 0, 0.13);
      it.holder.scale.setScalar(it.size * open);
      it.body.rotation.y = Math.sin(time * it.spin * 2 + it.angle) * 0.55 - now.x * 0.4;
      it.body.rotation.z = Math.sin(time * it.spin * 1.6 + it.angle * 2) * 0.1;
    }
    for (const b of beads) b.m.position.set(Math.cos(b.angle + spin), 0, Math.sin(b.angle + spin));
    adapt(dt);
    renderer.render(scene, camera);
  }

  const onMove = (e: PointerEvent) => { aim.x = (e.clientX / innerWidth) * 2 - 1; aim.y = (e.clientY / innerHeight) * 2 - 1; };
  let dragX: number | null = null;
  const onDown = (e: PointerEvent) => { dragX = e.clientX; canvas.setPointerCapture(e.pointerId); };
  const onDrag = (e: PointerEvent) => { if (dragX === null) return; velocity = THREE.MathUtils.clamp(velocity - (e.clientX - dragX) * 0.035, -7, 7); dragX = e.clientX; };
  const onUp = () => { dragX = null; };
  if (!calm) {
    addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onDrag);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas); ro.observe(portrait);
  resize();
  const stop = calm ? () => {} : visibleLoop(canvas, draw);
  return () => { stop(); ro.disconnect(); removeEventListener("pointermove", onMove); texture.dispose(); dispose(); };
}

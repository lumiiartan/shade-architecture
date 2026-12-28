import * as THREE from "three";
import { LOGO, letters, order, reach, type Piece, type Pt } from "./solids";

const S = 1 / 100;
const LOW = 0.28;
const HIGH = 1.55;
const cx = LOGO.x + LOGO.w / 2;
const cy = LOGO.y + LOGO.h / 2;

/** Bright in the logo means high in the model: the conic shade becomes a ramp that climbs around its centre. */
const height = (tone: number) => LOW + ((tone - 33) / 217) * (HIGH - LOW);
const at = (p: Pt, h: number): [number, number, number] => [(p[0] - cx) * S, h, (p[1] - cy) * S];

function ramp(piece: Piece, push: (...t: [number, number, number][]) => void) {
  const N = Math.round(piece.sweep / 2.5);
  const { center: c, outline, from, sweep, tones } = piece;
  // Even climb, so the roof reads as one continuous ramp.
  const h = (i: number) => {
    const k = i / N;
    return height(tones[0] + (tones[tones.length - 1] - tones[0]) * k);
  };
  const rim = (i: number): Pt => {
    const eps = i === 0 ? 0.05 : i === N ? -0.05 : 0;
    const deg = from + (sweep * i) / N + eps;
    const r = reach(outline, c, deg);
    const a = (deg * Math.PI) / 180;
    return [c[0] + r * Math.sin(a), c[1] - r * Math.cos(a)];
  };
  for (let i = 0; i < N; i++) {
    const a = rim(i), b = rim(i + 1), ha = h(i), hb = h(i + 1);
    push(at(c, ha), at(b, hb), at(a, ha));
    push(at(c, ha), at(c, hb), at(b, hb));
    push(at(a, 0), at(a, ha), at(b, hb));
    push(at(a, 0), at(b, hb), at(b, 0));
  }
  for (const [i, flip] of [[0, false], [N, true]] as const) {
    const a = rim(i), ha = h(i);
    const q: [number, number, number][] = [at(c, 0), at(c, ha), at(a, ha), at(a, 0)];
    if (flip) q.reverse();
    push(q[0], q[1], q[2]);
    push(q[0], q[2], q[3]);
  }
}

function slope(piece: Piece, box: { y: number; h: number }, push: (...t: [number, number, number][]) => void) {
  const { outline, linear } = piece;
  const h = (p: Pt) => {
    const k = (p[1] - box.y) / box.h;
    return LOW + (linear === "down" ? k : 1 - k) * (HIGH - LOW);
  };
  const v = outline.map(([x, y]) => new THREE.Vector2(x, y));
  for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(v, [])) push(...([a, c, b].map((i) => at(outline[i], h(outline[i]))) as [number, number, number][]));
  outline.forEach((a, i) => {
    const b = outline[(i + 1) % outline.length];
    push(at(a, 0), at(a, h(a)), at(b, h(b)));
    push(at(a, 0), at(b, h(b)), at(b, 0));
  });
}

export function createLightModel(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-10, 10, 4, -4, 0.1, 100);
  const model = new THREE.Group();
  const stone = new THREE.MeshStandardMaterial({ color: "#f1f1f0", roughness: 0.95, metalness: 0, side: THREE.DoubleSide, flatShading: true, shadowSide: THREE.DoubleSide });

  for (const l of order) {
    const pos: number[] = [];
    const push = (...t: [number, number, number][]) => t.forEach((p) => pos.push(...p));
    for (const piece of letters[l].pieces) (piece.linear ? slope(piece, letters[l].box, push) : ramp(piece, push));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, stone);
    m.castShadow = m.receiveShadow = true;
    model.add(m);
  }
  scene.add(model);

  const shade = new THREE.ShadowMaterial({ opacity: 0.4 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), shade);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const sun = new THREE.DirectionalLight("#ffffff", 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.025;
  sun.shadow.radius = 2;
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 70 });
  scene.add(sun, sun.target);
  const sky = new THREE.HemisphereLight("#eceef2", "#8f8d8a", 0.9);
  scene.add(sky);

  const warm = new THREE.Color("#ffb27a");
  const white = new THREE.Color("#fff8ee");
  let turn = 0;

  const draw = () => renderer.render(scene, camera);
  return {
    /** Sun angles in degrees. North is up the screen. */
    sun(altitude: number, azimuth: number) {
      const a = (Math.max(altitude, 0.6) * Math.PI) / 180;
      const z = (azimuth * Math.PI) / 180;
      sun.position.set(Math.sin(z) * Math.cos(a), Math.sin(a), -Math.cos(z) * Math.cos(a)).multiplyScalar(34);
      const up = Math.min(1, Math.max(0, altitude / 14));
      sun.color.copy(warm).lerp(white, up);
      sun.intensity = 1.1 + 2.3 * up;
      sky.intensity = 0.55 + 0.55 * up;
      draw();
    },
    theme(dusk: boolean) {
      stone.color.set(dusk ? "#c9c9c9" : "#f3f3f2");
      shade.opacity = dusk ? 0.75 : 0.34;
      draw();
    },
    turn(v: number) {
      turn = v;
      const el = (58 - 6 * v) * (Math.PI / 180);
      const az = v * 0.42;
      camera.position.set(Math.sin(az) * Math.cos(el) * 40, Math.sin(el) * 40, Math.cos(az) * Math.cos(el) * 40);
      camera.lookAt(0, 0.35, 0);
      draw();
    },
    resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      const half = 10.1;
      camera.left = -half; camera.right = half;
      camera.top = (half * h) / w; camera.bottom = (-half * h) / w;
      camera.updateProjectionMatrix();
      this.turn(turn);
    },
    destroy() {
      model.children.forEach((m) => (m as THREE.Mesh).geometry.dispose());
      stone.dispose();
      shade.dispose();
      renderer.dispose();
    },
  };
}
export type LightModel = ReturnType<typeof createLightModel>;

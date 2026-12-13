/** Draws the homepage loop: a folded paper bird that flies through frame after frame. */

type Vec3 = readonly [number, number, number];
type Projected = readonly [x: number, y: number, depth: number];
type Box = [left: number, top: number, right: number, bottom: number];

export interface View {
  ctx: CanvasRenderingContext2D;
  palette: { bg: string; text: string; accent: string };
  project: (point: Vec3) => Projected;
}

/** In one loop the bird passes this many frames and moves its wings this many times. */
const PASSED = 16;
const FLAPS = 6;
/** The number of frames to draw behind the bird and in front of it. */
const BEHIND = 6;
const AHEAD = 1;

const SIZE = 0.8;
const BIRD: Vec3 = [0.72, -0.22, 1.2];
const STEP: Vec3 = [0.66, -0.26, 1.2];
const heading = Math.atan2(STEP[0], STEP[2]);

const TAU = Math.PI * 2;
export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

/** Cool grey from a little above the page background (0) to the text color (1). */
const tone = (level: number) => {
  const t = clamp(level);
  return `rgb(${Math.round(mix(38, 243, t))}, ${Math.round(mix(42, 245, t))}, ${Math.round(mix(51, 250, t))})`;
};

/** Bird space to world space. The offset counts frames, from the bird toward the viewer. */
function place([x, y, z]: Vec3, offset: number, scale = 1): Vec3 {
  return [
    BIRD[0] + STEP[0] * offset + scale * (x * Math.cos(heading) + z * Math.sin(heading)),
    BIRD[1] + STEP[1] * offset + scale * y,
    BIRD[2] + STEP[2] * offset + scale * (-x * Math.sin(heading) + z * Math.cos(heading)),
  ];
}

/** The triangles of the bird in the pose that it has when it passes a frame. */
function birdFacets(frame: number): Vec3[][] {
  const phase = (frame / PASSED) * FLAPS * TAU;
  const inner = Math.sin(phase) * 0.72 + 0.14;
  const outer = inner + Math.sin(phase - 1.05) * 0.62 - 0.08;
  const beak: Vec3 = [0, 0.1, 1.28];
  const back: Vec3 = [0, 0.15, 0];
  const belly: Vec3 = [0, -0.2, 0.16];
  const tail: Vec3 = [0, 0.05, -1.05];
  const facets: Vec3[][] = [];

  for (const side of [-1, 1]) {
    const crown: Vec3 = [0, 0.21, 0.86];
    const throat: Vec3 = [0, 0, 0.82];
    const shoulder: Vec3 = [side * 0.15, 0.06, 0.48];
    const hip: Vec3 = [side * 0.13, 0.03, -0.3];
    const elbow = (z: number): Vec3 => [
      side * (0.14 + 0.82 * Math.cos(inner)),
      0.06 + 0.82 * Math.sin(inner),
      z,
    ];
    const tip = (reach: number, z: number): Vec3 => [
      side * (0.14 + 0.82 * Math.cos(inner) + reach * Math.cos(outer)),
      0.06 + 0.82 * Math.sin(inner) + reach * Math.sin(outer),
      z,
    ];
    facets.push(
      [beak, [side * 0.07, 0.21, 0.86], [side * 0.07, 0, 0.82]],
      [crown, shoulder, back],
      [crown, throat, shoulder],
      [throat, belly, shoulder],
      [shoulder, belly, hip],
      [shoulder, hip, back],
      [hip, belly, tail],
      [hip, tail, back],
      [hip, [side * 0.4, 0.12, -1.25], tail],
      [shoulder, elbow(0.62), elbow(-0.02)],
      [shoulder, elbow(-0.02), hip],
      [hip, elbow(-0.02), elbow(-0.38)],
      [elbow(0.62), tip(1.28, -0.14), elbow(-0.02)],
      [elbow(-0.02), tip(1.28, -0.14), tip(0.72, -0.42)],
      [elbow(-0.02), tip(0.72, -0.42), elbow(-0.38)],
    );
  }
  return facets;
}

/** How much a triangle faces the light, 0 to 1. Both sides of the paper reflect. */
function light([a, b, c]: Vec3[]) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const length = Math.hypot(n[0], n[1], n[2]) || 1;
  return Math.abs(n[0] * 0.28 + n[1] * 0.86 + n[2] * 0.42) / length;
}

function trace(ctx: CanvasRenderingContext2D, points: readonly Projected[]) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.closePath();
}

function drawBird({ ctx, palette, project }: View, frame: number, offset: number, strength = 1) {
  const facets = birdFacets(frame)
    .map((facet) => {
      const world = facet.map((point) => place(point, offset, SIZE));
      const points = world.map(project);
      return { points, depth: points[0][2] + points[1][2] + points[2][2], level: light(world) };
    })
    .sort((a, b) => a.depth - b.depth);
  const box: Box = [Infinity, Infinity, -Infinity, -Infinity];
  ctx.strokeStyle = palette.bg;
  ctx.lineWidth = 1.6;
  for (const { points, level } of facets) {
    trace(ctx, points);
    ctx.fillStyle = tone((0.2 + level * 0.82) * strength);
    ctx.fill();
    ctx.stroke();
    for (const [x, y] of points) {
      box[0] = Math.min(box[0], x);
      box[1] = Math.min(box[1], y);
      box[2] = Math.max(box[2], x);
      box[3] = Math.max(box[3], y);
    }
  }
  return box;
}

const [WIDTH, HEIGHT] = [1.75, 1.2];

/** The corners of the first and the last visible frame. All other frames are between them. */
export const corners = [0.2 - BEHIND, AHEAD - 0.1].flatMap((offset) =>
  [-1, 1].flatMap((x) => [-1, 1].map((y) => place([x * WIDTH, y * HEIGHT, 0], offset))),
);

function frameOutline(project: View["project"], offset: number) {
  const [w, h, r] = [WIDTH, HEIGHT, 0.16];
  const points: Projected[] = [];
  for (const [cx, cy, from] of [
    [w - r, h - r, 0],
    [-w + r, h - r, 0.25],
    [-w + r, -h + r, 0.5],
    [w - r, -h + r, 0.75],
  ]) {
    for (let i = 0; i <= 5; i++) {
      const angle = (from + i / 20) * TAU;
      points.push(
        project(place([cx + r * Math.cos(angle), cy + r * Math.sin(angle), 0], offset)),
      );
    }
  }
  return points;
}

/** The same corner marks that the headline has around Sloosh. */
function viewfinder({ ctx, palette }: View, [left, top, right, bottom]: Box) {
  const [pad, arm] = [26, 34];
  ctx.beginPath();
  for (const [x, y, dx, dy] of [
    [left - pad, top - pad, 1, 1],
    [right + pad, top - pad, -1, 1],
    [right + pad, bottom + pad, -1, -1],
    [left - pad, bottom + pad, 1, -1],
  ]) {
    ctx.moveTo(x + dx * arm, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + dy * arm);
  }
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 5;
  ctx.lineJoin = "miter";
  ctx.stroke();
}

let layer: CanvasRenderingContext2D | null | undefined;

/** Draws a see-through bird in one piece, so that the far side does not show through the paper. */
function fadeBird(view: View, frame: number, offset: number, strength: number, alpha: number) {
  const { ctx } = view;
  const { width, height } = ctx.canvas;
  layer ??= document.createElement("canvas").getContext("2d");
  if (!layer) return;
  if (layer.canvas.width !== width || layer.canvas.height !== height) {
    layer.canvas.width = width;
    layer.canvas.height = height;
  }
  layer.resetTransform();
  layer.clearRect(0, 0, width, height);
  layer.setTransform(ctx.getTransform());
  layer.lineJoin = "round";
  drawBird({ ...view, ctx: layer }, frame, offset, strength);
  ctx.save();
  ctx.resetTransform();
  ctx.globalAlpha = alpha;
  ctx.drawImage(layer.canvas, 0, 0);
  ctx.restore();
}

/** Progress goes from 0 to 1. Both ends look the same, so the loop has no visible start. */
export function drawFlight(view: View, progress: number) {
  const { ctx, palette, project } = view;
  const now = progress * PASSED;
  let box: Box | undefined;
  ctx.lineJoin = "round";

  // Far to near: the passed frames, the bird, then the next frame.
  for (let frame = Math.ceil(now) - BEHIND; frame <= Math.floor(now) + AHEAD; frame++) {
    const offset = frame - now;
    if (!box && offset > 0) box = drawBird(view, now, 0);
    const shown = smooth((offset + BEHIND) / 1.6) * smooth((AHEAD - offset) / 0.7);
    const near = 1 - clamp(Math.abs(offset) * 1.6);
    const kept = smooth((-offset - 0.35) / 0.5);
    const alpha = kept * shown;
    const strength = 0.46 + offset * 0.05;
    if (alpha > 0.99) drawBird(view, frame, offset, strength);
    else if (alpha > 0.01) fadeBird(view, frame, offset, strength, alpha);
    ctx.globalAlpha = (0.4 + 0.6 * near) * shown;
    ctx.strokeStyle = palette.text;
    ctx.lineWidth = 2.4 + 1.8 * near;
    trace(ctx, frameOutline(project, offset));
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  if (box) viewfinder(view, box);
}

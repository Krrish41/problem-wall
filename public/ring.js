// A ring of rounded enamel parts. On Today it is a day: one part for each problem, in
// the colour of its level, open parts dark, solved ones filled, five of five closed. The
// round charts on Progress are the same ring with parts as large as their counts.
// The large ring is drawn in WebGL and only when something changes. Without WebGL,
// and for small rings, it is a plain SVG drawing of the same thing.
import { h } from './ui.js';
import { TURN, angles } from './angles.js';

export const COLOURS = { Easy: '#45c97a', Medium: '#ffb13d', Hard: '#ff6a5f' };
const colourOf = (part) => part.colour ?? COLOURS[part.level];

// parts: [{ level or colour, solved, count }]. `mark` puts a white line outside one part.
export function flatRing(parts, { size = 120, width = 14, mark = -1, title } = {}) {
  const radius = (size - width) / 2 - (mark < 0 ? 0 : 6);
  const turn = TURN * radius;
  const done = parts.length > 0 && parts.every((p) => p.solved);
  const gap = done ? 0 : width + size * 0.03;
  const where = parts.length ? angles(parts) : [];
  const arc = (i, r, stroke, thick, extra = {}) => {
    const round = TURN * r;
    const from = (where[i].from / TURN) * round;
    const long = (where[i].span / TURN) * round;
    const cut = gap * (r / radius);
    return h('circle', {
      cx: size / 2, cy: size / 2, r, fill: 'none', stroke, 'stroke-width': thick,
      'stroke-linecap': done ? 'butt' : 'round',
      'stroke-dasharray': `${Math.max(0.1, long - cut)} ${round}`,
      'stroke-dashoffset': -(from + cut / 2),
      transform: `rotate(-90 ${size / 2} ${size / 2})`,
      ...extra,
    });
  };
  return h('svg', {
    class: 'flat-ring', viewBox: `0 0 ${size} ${size}`, width: size, height: size,
    role: title ? 'img' : null, 'aria-label': title, 'aria-hidden': title ? null : 'true', 'data-turn': turn.toFixed(0),
  },
  parts.map((part, i) => arc(i, radius, colourOf(part), width, { 'stroke-opacity': part.solved ? 1 : 0.22 })),
  mark < 0 ? null : arc(mark, radius + width / 2 + 4, '#f3f3f1', 3));
}

const VERTEX = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`;

// The ring has radius 1 and lies in the plane z = 0; the parts are tubes with round
// ends on a dark metal band, and they throw a soft shadow on the page behind.
const PIXEL = `#version 300 es
precision highp float;
uniform vec2 size, tilt;
uniform int count;
uniform vec3 colour[5];
uniform float from[5], span[5], fill[5], lift[5], closed;
out vec4 result;
const float TUBE = .145;

mat3 turn() {
  float a = cos(tilt.x), b = sin(tilt.x), c = cos(tilt.y), d = sin(tilt.y);
  return mat3(1, 0, 0, 0, a, b, 0, -b, a) * mat3(c, 0, -d, 0, 1, 0, d, 0, c);
}

// Distance, which part (5 is the metal) and how far along that part, 0 to 1.
vec3 scene(vec3 p) {
  float around = mod(atan(p.x, p.y), 6.2831853);
  vec3 best = vec3(length(vec2(length(p.xy) - 1., (p.z + .1) * 1.9)) - .1, 5, 0);
  for (int i = 0; i < count; i++) {
    float middle = from[i] + span[i] / 2.;
    float half_ = mix(max(.001, span[i] / 2. - TUBE - .05), span[i] / 2., closed);
    float off = mod(around - middle + 3.1415927, 6.2831853) - 3.1415927;
    float at = middle + clamp(off, -half_, half_);
    vec3 d = p - vec3(sin(at), cos(at), lift[i] * .14);
    float far = (length(d * vec3(1, 1, 1.25)) - TUBE) / 1.1;
    if (far < best.x) best = vec3(far, i, clamp(off / (2. * half_) + .5, 0., 1.));
  }
  return best;
}

vec3 normal(vec3 p) {
  const vec2 e = vec2(.002, 0);
  return normalize(vec3(scene(p + e.xyy).x - scene(p - e.xyy).x, scene(p + e.yxy).x - scene(p - e.yxy).x,
    scene(p + e.yyx).x - scene(p - e.yyx).x));
}

// The colour of the ring at a point on it.
vec3 shade(vec3 p, float which, float along, vec3 ray, mat3 m, vec3 light) {
  vec3 n = normal(p);
  int part = int(which + .5);
  float metal = part == 5 ? 1. : 0.;
  vec3 base = vec3(.16, .16, .155);
  if (part < 5) {
    vec3 open = mix(vec3(.17, .17, .165), colour[part], .16);
    base = fill[part] <= 0. ? open : mix(open, colour[part], 1. - smoothstep(fill[part] - .02, fill[part] + .001, along));
  }
  float sun = max(dot(n, light), 0.);
  float sky = .5 + .5 * dot(n, m * vec3(0, 1, 0));
  float near = clamp(scene(p + n * .12).x / .12, 0., 1.);
  vec3 mirror = reflect(ray, n);
  float glint = pow(max(dot(mirror, light), 0.), metal > .5 ? 14. : 48.);
  float strip = smoothstep(.75, 1., dot(mirror, m * normalize(vec3(.5, .35, .8))));
  return base * (.34 + .3 * sky + .62 * sun) * mix(.55, 1., near) + glint * mix(.4, .22, metal) + strip * .06;
}

// One ray a pixel. A ray that only grazes the ring gets a share of its colour, which
// keeps the edge smooth; rays far from the ring are not followed at all.
void main() {
  vec2 at = (gl_FragCoord.xy * 2. - size) / size.y;
  mat3 m = turn();
  vec3 eye = m * vec3(0, 0, 6), ray = m * normalize(vec3(at * 1.36, -6));
  vec3 light = m * normalize(vec3(-.55, .65, .75));
  vec3 flat_ = eye + ray * (-eye.z / ray.z);
  vec3 behind = eye + ray * ((-.3 - eye.z) / ray.z);
  // The shadow on the page: the ring again, a little down and to the right.
  vec4 shadow = vec4(0, 0, 0, .42 * (1. - smoothstep(.04, .3, abs(length(behind.xy - vec2(.07, -.1)) - 1.))));
  result = shadow;
  if (abs(length(flat_.xy) - 1.) > .42) return;
  float pixel = 2.72 / size.y;
  float t = 5.2, closest = 1e3, nearT = 5.2;
  for (int i = 0; i < 64 && t < 6.9; i++) {
    vec3 p = eye + ray * t;
    vec3 hit = scene(p);
    if (hit.x < .0015) {
      result = vec4(shade(p, hit.y, hit.z, ray, m, light), 1);
      return;
    }
    if (hit.x < closest) {
      closest = hit.x;
      nearT = t;
    }
    t += hit.x * .9;
  }
  float cover = 1. - closest / pixel;
  if (cover <= 0.) return;
  vec3 p = eye + ray * nearT;
  vec3 hit = scene(p);
  result = vec4(shade(p, hit.y, hit.z, ray, m, light) * cover, cover) + shadow * (1. - cover);
}`;

const rgb = (code) => [1, 3, 5].map((i) => parseInt(code.slice(i, i + 2), 16) / 255);

function build(gl) {
  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, PIXEL]]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const at = {};
  for (const name of ['size', 'tilt', 'count', 'colour', 'from', 'span', 'fill', 'lift', 'closed']) at[name] = gl.getUniformLocation(program, name);
  return at;
}

const tick = () => h('svg', { class: 'ring-tick', viewBox: '0 0 24 24' }, h('path', { d: 'M4.5 12.8l4.7 4.7L19.5 7' }));

// The large ring, of one to five parts. `middle` is the number and the word in it; on a
// day that is left out, and it counts the solved parts. `fresh` is the part that was
// ticked just now: the colour runs through it.
export function ring(parts, { onPick, onPoint, fresh = -1, middle = null, title } = {}) {
  const solved = parts.filter((p) => p.solved).length;
  const done = !middle && parts.length > 0 && solved === parts.length;
  const [big, small] = middle ?? [solved, `of ${parts.length}`];
  const centre = h('div', { class: 'ring-centre', 'aria-hidden': 'true' },
    done ? tick() : [h('b', {}, String(big)), h('span', {}, small)]);
  const node = h('div', { class: 'ring', role: 'img', 'aria-label': title }, centre);
  const canvas = h('canvas', { 'aria-hidden': 'true' });
  const gl = parts.length > 0 && parts.length <= 5 && canvas.getContext('webgl2', { antialias: false });
  const at = gl && build(gl);
  if (!at) {
    node.prepend(flatRing(parts, { size: 440, width: 56 }));
    return { node, point() {}, dispose() {} };
  }
  node.prepend(canvas);

  const where = angles(parts);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const now = { fill: [0, 0, 0, 0, 0], lift: [0, 0, 0, 0, 0], closed: 0, x: -0.32, y: 0 };
  parts.forEach((p, i) => { now.fill[i] = p.solved && (i !== fresh || calm) ? 1.05 : 0; });
  if (done && (fresh < 0 || calm)) now.closed = 1;
  const lean = { x: 0, y: 0 };
  let pointed = -1;
  let frame = 0;
  let before = 0;

  function draw(time) {
    frame = 0;
    const passed = Math.min(50, before ? time - before : 16);
    before = time;
    const side = Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio || 1));
    if (!side) return;
    if (canvas.width !== side) canvas.width = canvas.height = side;
    let moving = false;
    const pull = (from, to, ms) => {
      const next = calm ? to : from + (to - from) * (1 - Math.exp(-passed / ms));
      if (Math.abs(next - to) < 0.002) return to;
      moving = true;
      return next;
    };
    now.x = pull(now.x, -0.32 + lean.y * 0.16, 120);
    now.y = pull(now.y, lean.x * 0.2, 120);
    now.lift = now.lift.map((v, i) => pull(v, i === pointed ? 1 : 0, 70));
    parts.forEach((p, i) => {
      if (!p.solved || now.fill[i] >= 1.05) return;
      now.fill[i] = Math.min(1.05, now.fill[i] + passed / 700);
      moving = true;
    });
    if (done && parts.every((p, i) => now.fill[i] >= 1.05)) now.closed = pull(now.closed, 1, 160);

    const five = (value) => Array.from({ length: 5 }, (_, i) => value(i));
    gl.viewport(0, 0, side, side);
    gl.uniform2f(at.size, side, side);
    gl.uniform2f(at.tilt, now.x, now.y);
    gl.uniform1i(at.count, parts.length);
    gl.uniform3fv(at.colour, five((i) => rgb(parts[i] ? colourOf(parts[i]) : '#000000')).flat());
    gl.uniform1fv(at.from, five((i) => where[i]?.from ?? 0));
    gl.uniform1fv(at.span, five((i) => where[i]?.span ?? 0));
    gl.uniform1fv(at.fill, now.fill);
    gl.uniform1fv(at.lift, now.lift);
    gl.uniform1f(at.closed, now.closed);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (moving) start();
    else before = 0;
  }

  const start = () => { frame ||= requestAnimationFrame(draw); };

  // Which part is under the pointer: the same view as the shader, down to the plane of the ring.
  function under(e) {
    const box = canvas.getBoundingClientRect();
    const u = ((e.clientX - box.left) / box.width) * 2 - 1;
    const v = 1 - ((e.clientY - box.top) / box.height) * 2;
    const [a, b, c, d] = [Math.cos(now.x), Math.sin(now.x), Math.cos(now.y), Math.sin(now.y)];
    const spin = ([x, y, z]) => {
      const [p, q, r] = [c * x + d * z, y, -d * x + c * z];
      return [p, a * q - b * r, b * q + a * r];
    };
    const eye = spin([0, 0, 6]);
    const ray = spin([u * 1.36, v * 1.36, -6]);
    const t = -eye[2] / ray[2];
    const [x, y] = [eye[0] + ray[0] * t, eye[1] + ray[1] * t];
    if (Math.abs(Math.hypot(x, y) - 1) > 0.19) return -1;
    const angle = (Math.atan2(x, y) + TURN) % TURN;
    return where.findIndex((p) => angle >= p.from && angle < p.from + p.span);
  }

  const point = (i) => {
    if (i === pointed) return;
    pointed = i;
    start();
  };
  const move = (e) => {
    if (calm) return;
    lean.x = (e.clientX / innerWidth) * 2 - 1;
    lean.y = (e.clientY / innerHeight) * 2 - 1;
    start();
  };
  canvas.addEventListener('pointermove', (e) => {
    const i = under(e);
    canvas.style.cursor = i < 0 || !onPick ? '' : 'pointer';
    point(i);
    onPoint?.(i);
  });
  canvas.addEventListener('pointerleave', () => { point(-1); onPoint?.(-1); });
  canvas.addEventListener('click', (e) => {
    const i = under(e);
    if (i >= 0) onPick?.(i);
  });
  window.addEventListener('pointermove', move);
  const watch = new ResizeObserver(start);
  watch.observe(canvas);

  return {
    node,
    point,
    dispose() {
      window.removeEventListener('pointermove', move);
      watch.disconnect();
      cancelAnimationFrame(frame);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

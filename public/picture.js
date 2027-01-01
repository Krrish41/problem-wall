// Draws one frame of a lesson: rows of boxes, with pointers above and links between them.
import { h } from './ui.js';

const CELL = 56;
const GAP = 22;

function row(data, y) {
  const x = (i) => 48 + i * (CELL + GAP);
  const marks = data.marks ?? {};
  const parts = [];
  if (data.label) parts.push(h('text', { class: 'row-label', x: 20, y: y + 14 }, data.label));
  const top = y + (data.label ? 34 : 0) + (data.pointers ? 46 : 0);

  if (data.window) {
    const [from, to] = data.window;
    if (to >= from) {
      parts.push(h('rect', {
        class: 'window', x: x(from) - 7, y: top - 7, width: (to - from) * (CELL + GAP) + CELL + 14, height: CELL + 14, rx: 10,
      }));
    }
  }
  data.items.forEach((value, i) => {
    parts.push(
      h('rect', { class: 'cell ' + (marks[i] ?? ''), x: x(i), y: top, width: CELL, height: CELL, rx: 8 }),
      h('text', { class: 'value', x: x(i) + CELL / 2, y: top + CELL / 2 }, String(value)));
    if (data.index) parts.push(h('text', { class: 'index', x: x(i) + CELL / 2, y: top + CELL + 16 }, String(i)));
    if (data.links && i + 1 < data.items.length) {
      parts.push(h('path', { class: 'link', d: `M ${x(i) + CELL + 3} ${top + CELL / 2} h ${GAP - 8}`, 'marker-end': 'url(#head)' }));
    }
  });
  if (data.links && data.back >= 0) {
    const from = x(data.items.length - 1) + CELL / 2;
    const to = x(data.back) + CELL / 2;
    parts.push(h('path', {
      class: 'link', 'marker-end': 'url(#head)',
      d: `M ${from} ${top + CELL + 3} C ${from} ${top + CELL + 56} ${to} ${top + CELL + 56} ${to} ${top + CELL + 7}`,
    }));
  }

  // Pointers on the same box stand side by side in one label.
  const above = {};
  for (const [name, i] of Object.entries(data.pointers ?? {})) {
    if (i >= 0 && i < data.items.length) (above[i] ??= []).push(name);
  }
  for (const [i, names] of Object.entries(above)) {
    const middle = x(Number(i)) + CELL / 2;
    parts.push(
      h('text', { class: 'pointer', x: middle, y: top - 24 }, names.join(' and ')),
      h('path', { class: 'arrow', d: `M ${middle - 7} ${top - 16} h 14 l -7 10 z` }));
  }
  const height = top - y + CELL + (data.back >= 0 ? 66 : data.index ? 34 : 18);
  return { parts, height, width: x(data.items.length - 1) + CELL + 48 };
}

// Trees and graphs: nodes on a grid of columns and levels, joined by lines or arrows.
function tree(data, top) {
  const x = (node) => 48 + node.x * 86;
  const y = (node) => top + 30 + node.y * 78;
  const parts = data.edges.map(([a, b]) => {
    const from = data.nodes[a];
    const to = data.nodes[b];
    const dx = x(to) - x(from);
    const dy = y(to) - y(from);
    const length = Math.hypot(dx, dy) || 1;
    const trim = (data.arrows ? 31 : 26) / length;
    return h('line', {
      class: 'link', x1: x(from) + dx * trim, y1: y(from) + dy * trim, x2: x(to) - dx * trim, y2: y(to) - dy * trim,
      'marker-end': data.arrows ? 'url(#head)' : null,
    });
  });
  for (const [i, node] of data.nodes.entries()) {
    const wide = Math.max(46, node.text.length * 11 + 14);
    parts.push(
      h('rect', { class: 'cell ' + (node.mark ?? ''), x: x(node) - wide / 2, y: y(node) - 23, width: wide, height: 46, rx: 23 }),
      h('text', { class: 'value', x: x(node), y: y(node) }, node.text));
    if (!node.under) continue;
    // Under the node, unless a line runs straight down from it: then beside it.
    const below = data.edges.some(([a, b]) => a === i && data.nodes[b].x === node.x);
    parts.push(below
      ? h('text', { class: 'index side', x: x(node) + wide / 2 + 6, y: y(node) + 18 }, node.under)
      : h('text', { class: 'index', x: x(node), y: y(node) + 36 }, node.under));
  }
  return {
    parts,
    width: Math.max(...data.nodes.map(x), 0) + 60,
    height: Math.max(...data.nodes.map((n) => n.y), 0) * 78 + 92,
  };
}

// A grid of letters or numbers. Marks are named by "row,column".
function grid(data, top) {
  const parts = [];
  if (data.label) parts.push(h('text', { class: 'row-label', x: 20, y: top + 14 }, data.label));
  const first = top + (data.label ? 36 : 4);
  data.cells.forEach((line, r) => line.forEach((value, c) => {
    const x = 48 + c * 52;
    const y = first + r * 52;
    parts.push(
      h('rect', { class: 'cell ' + (data.marks?.[`${r},${c}`] ?? ''), x, y, width: 48, height: 48, rx: 7 }),
      h('text', { class: 'value', x: x + 24, y: y + 24 }, String(value)));
  }));
  const wide = Math.max(...data.cells.map((line) => line.length));
  return { parts, width: 48 + wide * 52 + 48, height: first - top + data.cells.length * 52 + 12 };
}

// Points on a plane. `range` is [left, bottom, right, top] and stays the same in every step.
function plane(data, top) {
  const [left, bottom, right, high] = data.range;
  const unit = Math.min(480 / (right - left), 320 / (high - bottom));
  const x = (v) => 60 + (v - left) * unit;
  const y = (v) => top + 24 + (high - v) * unit;
  const parts = [];
  if (left <= 0 && right >= 0) parts.push(h('line', { class: 'axis', x1: x(0), x2: x(0), y1: y(high), y2: y(bottom) }));
  if (bottom <= 0 && high >= 0) parts.push(h('line', { class: 'axis', x1: x(left), x2: x(right), y1: y(0), y2: y(0) }));
  for (const c of data.circles ?? []) parts.push(h('circle', { class: 'circle', cx: x(c.x), cy: y(c.y), r: c.r * unit }));
  for (const p of data.points) {
    parts.push(h('circle', { class: 'cell ' + (p.mark ?? ''), cx: x(p.x), cy: y(p.y), r: 9 }));
    if (p.text) parts.push(h('text', { class: 'index', x: x(p.x), y: y(p.y) - 20 }, p.text));
  }
  return { parts, width: x(right) + 60, height: (high - bottom) * unit + 56 };
}

// Stretches on a number line, such as meetings. `range` is [from, to]; `lane` is the line a stretch lies on.
function spans(data, top) {
  const [from, to] = data.range;
  const unit = 560 / (to - from);
  const x = (v) => 48 + (v - from) * unit;
  const parts = [];
  if (data.label) parts.push(h('text', { class: 'row-label', x: 20, y: top + 14 }, data.label));
  const first = top + (data.label ? 38 : 6);
  const lanes = Math.max(...data.spans.map((s) => s.lane ?? 0), 0) + 1;
  for (const s of data.spans) {
    const y = first + (s.lane ?? 0) * 40;
    parts.push(
      h('rect', { class: 'cell ' + (s.mark ?? ''), x: x(s.from), y, width: Math.max((s.to - s.from) * unit, 6), height: 30, rx: 7 }),
      h('text', { class: 'value', x: (x(s.from) + x(s.to)) / 2, y: y + 15 }, s.text ?? `${s.from}–${s.to}`));
  }
  const axis = first + lanes * 40 + 4;
  const step = Math.max(1, Math.ceil((to - from) / 14));
  parts.push(h('line', { class: 'axis', x1: x(from), x2: x(to), y1: axis, y2: axis }));
  for (let v = from; v <= to; v += step) parts.push(h('text', { class: 'index', x: x(v), y: axis + 16 }, String(v)));
  return { parts, width: 560 + 96, height: axis - top + 34 };
}

function draw(frame) {
  let height = 12;
  let width = 200;
  const parts = [];
  const add = (done) => {
    parts.push(...done.parts);
    height += done.height;
    width = Math.max(width, done.width);
  };
  if (frame.tree?.nodes.length) add(tree(frame.tree, height));
  if (frame.grid) add(grid(frame.grid, height));
  if (frame.plane) add(plane(frame.plane, height));
  if (frame.spans) add(spans(frame.spans, height));
  for (const data of frame.rows ?? []) add(row(data, height));
  return { parts, width, height: height + 8 };
}

export function picture(frame, all) {
  // The same size for every step, so that nothing jumps.
  const sizes = all.map(draw);
  const width = Math.max(...sizes.map((s) => s.width));
  const height = Math.max(...sizes.map((s) => s.height));
  return h('svg', { class: 'picture', viewBox: `0 0 ${width} ${height}`, width, height, role: 'img', 'aria-label': frame.caption },
    h('defs', {}, h('marker', { id: 'head', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto' },
      h('path', { class: 'head', d: 'M0 0 L10 5 L0 10 z' }))),
    draw(frame).parts);
}

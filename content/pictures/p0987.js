// Problem 987 on our own example: two nodes share one place.
export default () => {
  const nodes = [
    { v: 5, x: 1, y: 0, col: 0, left: 1, right: 2 },
    { v: 3, x: 0, y: 1, col: -1, right: 3 },
    { v: 9, x: 2, y: 1, col: 1, left: 4, right: 5 },
    { v: 8, x: 0.7, y: 2, col: 0 },
    { v: 6, x: 1.3, y: 2, col: 0 },
    { v: 2, x: 3, y: 2, col: 2 },
  ];
  const edges = nodes.flatMap((n, i) => [n.left, n.right].filter((c) => c !== undefined).map((c) => [i, c]));
  const seen = [];
  const frames = [];
  const show = (caption, list, marks = {}) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x * 1.3, y: n.y, text: String(n.v), under: seen.includes(i) ? `${n.col}, ${n.y}` : '', mark: marks[i] ?? '' })) },
    rows: [{ label: 'values in order', items: list.length ? list : [''] }],
  });
  show('Give every node its column and row. The root is at column 0, row 0.', []);
  const walk = (i, how) => {
    if (i === undefined) return;
    seen.push(i);
    const { v, col, y, left, right } = nodes[i];
    show(`${v}: ${how}column ${col}, row ${y}.`, [], { [i]: 'on' });
    walk(left, 'one to the left and one down, ');
    walk(right, 'one to the right and one down, ');
  };
  walk(0, '');
  const order = nodes.map((_, i) => i).sort((a, b) => nodes[a].col - nodes[b].col || nodes[a].y - nodes[b].y || nodes[a].v - nodes[b].v);
  const list = [];
  for (const col of [...new Set(order.map((i) => nodes[i].col))]) {
    const part = order.filter((i) => nodes[i].col === col);
    if (list.length) list.push('');
    list.push(...part.map((i) => nodes[i].v));
    show(col === 0
      ? `Column 0: ${part.map((i) => nodes[i].v).join(', ')}. 6 and 8 share one place, so the smaller value comes first.`
      : `Column ${col}: ${part.map((i) => nodes[i].v).join(', ')}.`, [...list], Object.fromEntries(part.map((i) => [i, 'found'])));
  }
  return frames;
};

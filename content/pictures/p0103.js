// Problem 103 on our own example: every second level from right to left.
export default () => {
  const nodes = [
    { text: '7', x: 2, y: 0, kids: [1, 2] },
    { text: '2', x: 1, y: 1, kids: [3, 4] },
    { text: '5', x: 3, y: 1, kids: [5] },
    { text: '8', x: 0.5, y: 2, kids: [] },
    { text: '1', x: 1.5, y: 2, kids: [6] },
    { text: '4', x: 3.5, y: 2, kids: [7] },
    { text: '9', x: 1, y: 3, kids: [] },
    { text: '3', x: 4, y: 3, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const out = [];
  const frames = [];
  const show = (caption, level) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, mark: level.includes(i) ? 'on' : '' })) },
    rows: [{ label: 'the answer, level by level', items: out.length ? out.flatMap((l, i) => (i ? ['', ...l] : l)) : [''] }],
  });
  show('Visit every level from left to right. Only the writing changes its direction.', []);
  let level = [0];
  let forward = true;
  while (level.length) {
    const values = level.map((i) => nodes[i].text);
    out.push(forward ? values : [...values].reverse());
    show(forward ? (values.length === 1 ? `The first level has only ${values[0]}.` : `${values.join(', ')}: this level runs forward, so add each value at the end.`) : `${values.join(', ')}: this level runs backwards, so add each value at the front: ${out.at(-1).join(', ')}.`, level);
    level = level.flatMap((i) => nodes[i].kids);
    forward = !forward;
  }
  show('Four levels, in turn from the left and from the right.', []);
  return frames;
};

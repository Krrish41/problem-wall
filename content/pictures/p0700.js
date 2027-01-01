// Problem 700 on our own example: search for 13.
export default () => {
  const nodes = [
    { v: 9, x: 2, y: 0, kids: [1, 2] },
    { v: 3, x: 1, y: 1, kids: [3] },
    { v: 16, x: 3.2, y: 1, kids: [4, 5] },
    { v: 6, x: 1.5, y: 2, kids: [] },
    { v: 11, x: 2.6, y: 2, kids: [6] },
    { v: 20, x: 3.8, y: 2, kids: [] },
    { v: 13, x: 3.1, y: 3, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const out = new Set();
  const drop = (i) => {
    out.add(i);
    nodes[i].kids.forEach(drop);
  };
  const frames = [];
  const show = (caption, at, done = false) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: String(n.v), mark: i === at ? (done ? 'found' : 'on') : out.has(i) ? 'out' : '' })) },
  });
  show('Search for 13. Smaller values are always on the left, larger ones on the right.');
  drop(1);
  show('13 is larger than 9. Go right, the whole left side is out.', 0);
  drop(5);
  show('13 is smaller than 16. Go left.', 2);
  show('13 is larger than 11. Go right.', 4);
  show('Found. Return this node.', 6, true);
  return frames;
};

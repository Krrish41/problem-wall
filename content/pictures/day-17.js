// The worked example of day 17: the smallest value larger than 15.
export default () => {
  const nodes = [
    { v: 20, x: 3, y: 0, kids: [1, 2] },
    { v: 10, x: 1.5, y: 1, kids: [3, 4] },
    { v: 30, x: 4.5, y: 1, kids: [5, 6] },
    { v: 5, x: 0.8, y: 2, kids: [] },
    { v: 15, x: 2.2, y: 2, kids: [] },
    { v: 25, x: 3.8, y: 2, kids: [] },
    { v: 40, x: 5.2, y: 2, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const out = new Set();
  const frames = [];
  const drop = (i) => {
    out.add(i);
    nodes[i].kids.forEach(drop);
  };
  const show = (caption, at, best, done = false) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: String(n.v), mark: done && n.v === best ? 'found' : i === at ? 'on' : out.has(i) ? 'out' : '' })) },
    rows: [{ label: 'best candidate', items: [best ?? ''] }],
  });
  show('Which is the smallest value larger than 15?');
  drop(2);
  show('20 is larger than 15: a candidate. Smaller ones can only be on its left, so the right side is out.', 0, 20);
  drop(3);
  show('10 is too small, and so is everything on its left. Go right.', 1, 20);
  show('15 isn\'t larger than 15. Go right, but there is nothing.', 4, 20);
  show('The last candidate is the answer: 20. We looked at 3 of 7 nodes.', undefined, 20, true);
  return frames;
};

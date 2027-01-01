// Problem 230 on our own example: the third smallest value.
export default () => {
  const nodes = [
    { v: 12, x: 2.4, y: 0, kids: [1, 2] },
    { v: 5, x: 1.2, y: 1, kids: [3, 4] },
    { v: 17, x: 3.6, y: 1, kids: [] },
    { v: 2, x: 0.5, y: 2, kids: [] },
    { v: 9, x: 1.9, y: 2, kids: [5] },
    { v: 7, x: 1.3, y: 3, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const open = [];
  const done = [];
  const frames = [];
  const show = (caption, at, found = false) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: String(n.v), mark: i === at ? (found ? 'found' : 'on') : done.includes(i) ? 'out' : '' })) },
    rows: [
      { label: 'stack, the top on the right', items: open.length ? open.map((i) => nodes[i].v) : [''] },
      { label: 'visited in order', items: done.length ? done.map((i) => nodes[i].v) : [''] },
    ],
  });
  show('k = 3. In order the values come out sorted. Go left first and push every node.');
  open.push(0, 1, 3);
  show('Push 12, 5 and 2. Further left there is nothing.', 3);
  open.pop();
  done.push(3);
  show('Pop 2: number 1. It has no right side.', 3);
  open.pop();
  done.push(1);
  show('Pop 5: number 2. Now go to its right side.', 1);
  open.push(4, 5);
  show('From 9 go left again: push 9 and 7.', 5);
  open.pop();
  done.push(5);
  show('Pop 7: number 3. That is the answer. The nodes 9, 12 and 17 are never visited.', 5, true);
  return frames;
};

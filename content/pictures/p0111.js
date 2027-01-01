// Problem 111 on our own example: the nearest leaf is on level 3.
export default () => {
  const nodes = [
    { text: '8', x: 2, y: 0, kids: [1, 2] },
    { text: '2', x: 1, y: 1, kids: [3] },
    { text: '6', x: 3, y: 1, kids: [4, 5] },
    { text: '9', x: 0.5, y: 2, kids: [6] },
    { text: '1', x: 2.4, y: 2, kids: [] },
    { text: '4', x: 3.6, y: 2, kids: [7] },
    { text: '3', x: 1, y: 3, kids: [] },
    { text: '7', x: 4.1, y: 3, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const done = [];
  const frames = [];
  const show = (caption, now, queue, mark = 'on') => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, mark: now.includes(i) ? mark : done.includes(i) ? 'out' : '' })) },
    rows: [{ label: 'queue, the front on the left', items: queue.length ? queue.map((i) => nodes[i].text) : [''] }],
  });
  show('Which leaf is the nearest? Look level by level.', [], [0]);
  show('Level 1: 8 has children. They go into the queue.', [0], [1, 2]);
  done.push(0);
  show('Level 2: 2 has one child, so it is no leaf. 6 has two.', [1, 2], [3, 4, 5]);
  done.push(1, 2);
  show('Level 3: 9 has a child. It goes into the queue.', [3], [4, 5, 6]);
  done.push(3);
  show('Next comes 1. It has no children: the first leaf, on level 3. Stop here. The 4 is never looked at.', [4], [5, 6], 'found');
  return frames;
};

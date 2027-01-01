// The worked example of day 19: the level with the most leaves.
export default () => {
  const nodes = [
    { text: '6', x: 2, y: 0, kids: [1, 2] },
    { text: '3', x: 0.9, y: 1, kids: [3] },
    { text: '8', x: 3.1, y: 1, kids: [4, 5] },
    { text: '4', x: 0.3, y: 2, kids: [] },
    { text: '1', x: 2.4, y: 2, kids: [] },
    { text: '5', x: 3.8, y: 2, kids: [6] },
    { text: '9', x: 3.2, y: 3, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const frames = [];
  const show = (caption, level, queue) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, mark: !level.includes(i) ? '' : n.kids.length ? 'on' : 'found' })) },
    rows: [{ label: 'queue, the front on the left', items: queue.length ? queue.map((i) => nodes[i].text) : [''] }],
  });
  let level = [0];
  let best = 0;
  let most = 0;
  show('Which level has the most leaves? The queue starts with the root.', [], level);
  for (let number = 1; level.length; number++) {
    const leaves = level.filter((i) => !nodes[i].kids.length);
    const next = level.flatMap((i) => nodes[i].kids);
    if (leaves.length > most) {
      most = leaves.length;
      best = number;
    }
    const names = (list) => list.map((i) => nodes[i].text).join(', ');
    show(`Level ${number} is ${names(level)}. Leaves: ${leaves.length ? names(leaves) : 'none'}. ${next.length ? `Into the queue: ${names(next)}.` : 'There are no children.'}`, level, next);
    level = next;
  }
  show(`Level ${best} has the most leaves: ${most}.`, [3, 4, 5], []);
  return frames;
};

// Problem 450 on our own example: delete 8, which has two children.
export default () => {
  const place = { root: [2.4, 0], left: [1.2, 1], right: [3.6, 1], a: [0.6, 2], b: [1.8, 2], c: [3, 2], d: [4.2, 2], e: [3.5, 3] };
  const before = { root: 8, left: 4, right: 14, a: 2, b: 6, c: 10, d: 17, e: 12 };
  const lines = [['root', 'left'], ['root', 'right'], ['left', 'a'], ['left', 'b'], ['right', 'c'], ['right', 'd'], ['c', 'e']];
  const frames = [];
  const show = (caption, values, edges, marks = {}, order) => frames.push({
    caption,
    tree: { edges: edges.map((e) => e.map((id) => Object.keys(values).indexOf(id))), nodes: Object.entries(values).map(([id, v]) => ({ id, x: place[id][0], y: place[id][1], text: String(v), mark: marks[id] ?? '' })) },
    rows: [{ label: 'the values in order', items: order }],
  });
  const all = [2, 4, 6, 8, 10, 12, 14, 17];
  show('Delete 8. It has two children, so no single side can move up.', before, lines, { root: 'on' }, all);
  show('Which value may stand here? The next larger one: go right once, then left as far as possible.', before, lines, { root: 'on', right: 'on' }, all);
  show('That is 10. All values on the left are smaller, all others on the right are larger.', before, lines, { root: 'on', c: 'found' }, all);
  const copied = { ...before, root: 10 };
  show('Write 10 into the node. Now 10 stands there twice, and the old one has to go.', copied, lines, { root: 'found', c: 'on' }, [2, 4, 6, 10, 10, 12, 14, 17]);
  const after = { ...copied, c: 12, e: '' };
  show('The old 10 has no left child. So its right child 12 moves up. The values are still sorted.', after, lines.filter(([, to]) => to !== 'e'), { root: 'found', c: 'found', e: 'out' }, [2, 4, 6, 10, 12, 14, 17]);
  return frames;
};

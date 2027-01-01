// Problem 1971 on our own example: is there a way from 1 to 5?
export default () => {
  const spots = [[1, 1.6], [0, 0.6], [2.6, 0.6], [1.3, 0], [2.6, 1.6], [3.9, 0]];
  const edges = [[1, 3], [2, 5], [0, 4], [3, 2]];
  const parent = spots.map((_, i) => i);
  const laid = [];
  const find = (x) => (parent[x] === x ? x : find(parent[x]));
  const frames = [];
  const show = (caption, now = [], mark = 'on', marks = {}) => frames.push({
    caption,
    tree: { edges: [...laid], nodes: spots.map(([x, y], i) => ({ id: i, x, y, text: String(i), mark: now.includes(i) ? mark : '' })) },
    rows: [{ label: 'parent, a leader has itself', items: [...parent], index: true, marks }],
  });
  show('Is there a way from 1 to 5? At first every spot is a group of its own.', [1, 5]);
  for (const [a, b] of edges) {
    const [x, y] = [find(a), find(b)];
    parent[x] = y;
    laid.push([a, b]);
    show(`Edge ${a}-${b}: the leader ${x} goes below the leader ${y}.`, [a, b], 'on', { [x]: 'found' });
  }
  show(`1 has the leader ${find(1)}, and 5 has the leader ${find(5)}. The same group, so there is a way.`, [1, 5], 'found');
  return frames;
};

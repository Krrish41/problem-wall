// Problem 684 on our own example: five spots, five edges.
export default () => {
  const spots = { 1: [3.9, 0.7], 2: [0, 1.4], 3: [0, 0], 4: [1.3, 0.7], 5: [2.6, 0.7] };
  const edges = [[3, 4], [1, 5], [2, 4], [4, 5], [2, 3]];
  const parent = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 };
  const laid = [];
  const find = (x) => (parent[x] === x ? x : find(parent[x]));
  const frames = [];
  const show = (caption, now = [], mark = 'on', marks = {}) => frames.push({
    caption,
    tree: { edges: [...laid], nodes: Object.entries(spots).map(([v, [x, y]]) => ({ id: Number(v), x, y, text: v, mark: now.includes(Number(v)) ? mark : '' })) },
    rows: [
      { label: 'spot', items: [1, 2, 3, 4, 5] },
      { label: 'its parent, a leader has itself', items: Object.values(parent), marks },
    ],
  });
  show('Add the edges one by one. Which one connects two spots that are connected already?');
  for (const [a, b] of edges) {
    const [x, y] = [find(a), find(b)];
    laid.push([a - 1, b - 1]);
    if (x === y) {
      show(`Edge ${a}-${b}: both have the leader ${x}. They were connected before, so this edge closes the loop. Return it.`, [a, b], 'found');
      break;
    }
    parent[x] = y;
    show(`Edge ${a}-${b}: leaders ${x} and ${y}. Two groups become one.`, [a, b], 'on', { [x - 1]: 'found' });
  }
  return frames;
};

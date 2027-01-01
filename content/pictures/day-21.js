// The worked example of day 21: six computers and their cables.
export default () => {
  const spots = [[0, 0], [1.4, 0], [2.8, 0], [0, 1.2], [1.4, 1.2], [2.8, 1.2]];
  const cables = [[0, 3], [1, 4], [3, 4], [0, 1], [2, 5], [4, 2]];
  const parent = spots.map((_, i) => i);
  const size = spots.map(() => 1);
  const laid = [];
  let groups = spots.length;
  const find = (x) => {
    while (parent[x] !== x) x = parent[x];
    return x;
  };
  const frames = [];
  const show = (caption, now = [], marks = {}) => frames.push({
    caption,
    tree: { edges: [...laid], nodes: spots.map(([x, y], i) => ({ id: i, x, y, text: String(i), mark: now.includes(i) ? 'on' : groups === 1 ? 'found' : '' })) },
    rows: [
      { label: 'parent of 0 to 5, a leader has itself', items: [...parent], index: true, marks },
      { label: 'groups', items: [groups] },
    ],
  });
  show('Every computer leads a group of its own.');
  cables.forEach(([a, b], i) => {
    let [large, small] = [find(a), find(b)];
    laid.push([a, b]);
    if (large === small) {
      show(`Cable ${a}-${b}: both have the leader ${large}. They are connected already, nothing changes.`, [a, b]);
      return;
    }
    if (size[large] < size[small]) [large, small] = [small, large];
    parent[small] = large;
    size[large] += size[small];
    groups--;
    show(`Cable ${a}-${b}: the leaders are ${large} and ${small}. Put ${small} below ${large}. ${groups} ${groups === 1 ? 'group is' : 'groups are'} left.`, [a, b], { [small]: 'found' });
    if (groups === 1) show(`After cable number ${i + 1} only one group is left: everyone is connected.`);
  });
  return frames;
};

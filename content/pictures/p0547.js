// Problem 547 on our own example: five cities, two provinces.
export default () => {
  const spots = [[0, 0], [1.3, 0], [2.9, 0], [0.6, 1.1], [3.9, 0.9]];
  const table = [
    [1, 0, 0, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 1, 0, 1],
    [1, 1, 0, 1, 0],
    [0, 0, 1, 0, 1],
  ];
  const parent = spots.map((_, i) => i);
  const laid = [];
  let groups = spots.length;
  const find = (x) => (parent[x] === x ? x : find(parent[x]));
  const frames = [];
  const show = (caption, pair, marks = {}) => frames.push({
    caption,
    tree: { edges: [...laid], nodes: spots.map(([x, y], i) => ({ id: i, x, y, text: String(i), mark: pair?.includes(i) ? 'on' : '' })) },
    grid: { label: 'the table', cells: table.map((row) => [...row]), marks: pair ? { [`${pair[0]},${pair[1]}`]: 'on' } : {} },
    rows: [{ label: 'parent', items: [...parent], index: true, marks }, { label: 'groups', items: [groups] }],
  });
  show('Five cities, so five groups at first. Each 1 below the diagonal is a connection.');
  for (let i = 0; i < table.length; i++) {
    for (let j = 0; j < i; j++) {
      if (!table[i][j]) continue;
      const [a, b] = [find(i), find(j)];
      laid.push([i, j]);
      if (a !== b) {
        parent[a] = b;
        groups--;
      }
      show(a === b ? `${i} and ${j} are in one group already.` : `${i} and ${j} are connected. Put the leader ${a} below the leader ${b}: ${groups} groups.`, [i, j], a === b ? {} : { [a]: 'found' });
    }
  }
  show(`${groups} provinces: 0, 1, 3 and 2, 4.`);
  return frames;
};

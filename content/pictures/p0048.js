// Problem 48 on our own example: 3 by 3.
export default () => {
  const a = [[4, 1, 7], [3, 8, 2], [9, 5, 6]];
  const frames = [];
  const show = (caption, marks = {}) => frames.push({ caption, grid: { label: 'the grid', cells: a.map((row) => [...row]), marks } });
  show('Turn it to the right. The first row, 4 1 7, has to become the last column.');
  show('First swap along the diagonal. The diagonal itself stays.', { '0,0': 'on', '1,1': 'on', '2,2': 'on' });
  for (const [r, c] of [[0, 1], [0, 2], [1, 2]]) {
    const [x, y] = [a[r][c], a[c][r]];
    a[r][c] = y;
    a[c][r] = x;
    show(`Swap ${x} and ${y}: row ${r}, column ${c} with row ${c}, column ${r}.`, { [`${r},${c}`]: 'found', [`${c},${r}`]: 'found' });
  }
  show('Now 4 1 7 is the first column. It only has to move to the other side.', { '0,0': 'on', '1,0': 'on', '2,0': 'on' });
  for (const row of a) row.reverse();
  show('Mirror each row: first and last change places. Done, and no second grid was needed.', { '0,0': 'found', '0,2': 'found', '1,0': 'found', '1,2': 'found', '2,0': 'found', '2,2': 'found' });
  return frames;
};

// Problem 118 for six rows.
export default () => {
  const n = 6;
  const cells = Array.from({ length: n }, () => Array(n).fill(''));
  const frames = [];
  const show = (caption, marks = {}) => frames.push({
    caption,
    grid: { label: 'the rows, written from the left', cells: cells.map((row) => [...row]), marks: { ...Object.fromEntries(cells.flatMap((row, r) => row.flatMap((_, c) => (c > r ? [[`${r},${c}`, 'out']] : [])))), ...marks } },
  });
  show('Each row is one longer than the row before.');
  for (let r = 0; r < n; r++) {
    for (let c = 0; c <= r; c++) cells[r][c] = c === 0 || c === r ? 1 : cells[r - 1][c - 1] + cells[r - 1][c];
    if (r < 2) show(`Row ${r}: only ${r ? 'the two edges' : 'one number'}, always 1.`, Object.fromEntries(cells[r].slice(0, r + 1).map((_, c) => [`${r},${c}`, 'found'])));
    else show(`Row ${r}: 1 at both ends. At place 1 stands ${cells[r - 1][0]} + ${cells[r - 1][1]} = ${cells[r][1]}, the sum of the place above and the one on its left.`, { [`${r - 1},0`]: 'on', [`${r - 1},1`]: 'on', [`${r},1`]: 'found' });
  }
  return frames;
};

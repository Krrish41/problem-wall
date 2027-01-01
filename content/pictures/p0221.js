// Problem 221 on our own example: 4 rows, 5 columns.
export default () => {
  const grid = ['01110', '11111', '11110', '01101'].map((line) => [...line].map(Number));
  const side = grid.map((row) => row.map(() => 0));
  const frames = [];
  const show = (caption, upTo, marks = {}) => frames.push({
    caption,
    grid: { label: 'above: the sides, below: the grid', cells: [...side.map((row, r) => row.map((v, c) => (r * 5 + c <= upTo ? v : ''))), Array(5).fill(''), ...grid], marks: { ...Object.fromEntries(Array.from({ length: 5 }, (_, c) => [`4,${c}`, 'out'])), ...marks } },
  });
  let best = 0;
  grid.forEach((row, r) => row.forEach((v, c) => {
    side[r][c] = v ? 1 + Math.min(side[r - 1]?.[c] ?? 0, side[r][c - 1] ?? 0, side[r - 1]?.[c - 1] ?? 0) : 0;
    best = Math.max(best, side[r][c]);
  }));
  const area = (r, c, size) => Object.fromEntries(Array.from({ length: size * size }, (_, i) => [`${5 + r - Math.floor(i / size)},${c - (i % size)}`, 'found']));
  const near = (r, c) => ({ [`${r - 1},${c}`]: 'on', [`${r},${c - 1}`]: 'on', [`${r - 1},${c - 1}`]: 'on', [`${r},${c}`]: 'found' });
  show('Below is the grid. Above, each cell gets the side of the largest square that has its lower right corner there.', -1);
  show('The first row: nothing lies above, so a 1 gives 1 and a 0 gives 0.', 4);
  show('Row 1, column 2: above 1, left 1, diagonal 1. So 1 + 1 = 2.', 7, { ...near(1, 2), ...area(1, 2, 2) });
  show('Row 1, column 4: above is 0. So only 1 + 0 = 1.', 9, { ...near(1, 4), ...area(1, 4, 1) });
  show('Row 2, column 2: above 2, left 2, diagonal 1. The smallest counts: 1 + 1 = 2.', 12, { ...near(2, 2), ...area(2, 2, 2) });
  show('Row 2, column 3: above 2, left 2, diagonal 2. So 1 + 2 = 3.', 13, { ...near(2, 3), ...area(2, 3, 3) });
  show(`The last row brings nothing larger. The best side is ${best}, so the area is ${best * best}.`, 19, { '2,3': 'found', ...area(2, 3, 3) });
  return frames;
};

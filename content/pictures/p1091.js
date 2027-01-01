// Problem 1091 on our own example: a grid of 4 x 4.
export default () => {
  const grid = [
    [0, 0, 0, 1],
    [1, 1, 0, 1],
    [0, 0, 1, 0],
    [0, 1, 0, 0],
  ];
  const n = grid.length;
  const length = grid.map((row) => row.map(() => 0));
  const from = {};
  const frames = [];
  const show = (caption, now = [], way = []) => {
    const marks = {};
    grid.forEach((row, r) => row.forEach((v, c) => { if (v) marks[`${r},${c}`] = 'out'; }));
    for (const key of now) marks[key] = 'on';
    for (const key of way) marks[key] = 'found';
    frames.push({ caption, grid: { label: 'length of the way, x is blocked', cells: grid.map((row, r) => row.map((v, c) => (v ? 'x' : length[r][c] || ''))), marks } });
  };
  show('From the upper left to the lower right corner. All eight neighbours count.');
  length[0][0] = 1;
  let ring = [[0, 0]];
  show('The start alone is a way with 1 cell.', ['0,0']);
  while (!length[n - 1][n - 1]) {
    const next = [];
    for (const [r, c] of ring) {
      for (let y = Math.max(0, r - 1); y <= Math.min(n - 1, r + 1); y++) {
        for (let x = Math.max(0, c - 1); x <= Math.min(n - 1, c + 1); x++) {
          if (grid[y][x] || length[y][x]) continue;
          length[y][x] = length[r][c] + 1;
          from[`${y},${x}`] = `${r},${c}`;
          next.push([y, x]);
        }
      }
    }
    ring = next;
    const size = length[ring[0][0]][ring[0][1]];
    show(`${ring.length === 1 ? 'One cell is' : `${ring.length} cells are`} reached with a way of ${size} cells.`, ring.map(([r, c]) => `${r},${c}`));
  }
  const way = [`${n - 1},${n - 1}`];
  while (from[way.at(-1)]) way.push(from[way.at(-1)]);
  show(`The goal is reached for the first time, so ${length[n - 1][n - 1]} cells are the shortest way.`, [], way);
  return frames;
};

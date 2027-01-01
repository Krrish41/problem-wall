// Problem 733 on our own example: colour 7 becomes 9, starting in the middle row.
export default () => {
  const grid = [[7, 7, 4, 4, 7], [4, 7, 7, 4, 7], [4, 4, 7, 7, 4]];
  const [sr, sc] = [1, 1];
  const old = grid[sr][sc];
  const color = 9;
  const painted = {};
  const frames = [];
  const show = (caption, at) => frames.push({
    caption,
    grid: { cells: grid.map((line) => [...line]), marks: { ...painted, ...(at && { [at]: 'on' }) } },
  });
  show(`Start in row ${sr}, column ${sc}. Turn its ${old}, and every ${old} connected to it, into ${color}.`, `${sr},${sc}`);
  const names = { '1,0': 'below', '-1,0': 'above', '0,1': 'to the right', '0,-1': 'to the left' };
  const fill = (r, c, how) => {
    if (grid[r]?.[c] !== old) return;
    grid[r][c] = color;
    show(how ? `The cell ${how} is a ${old} as well: paint it.` : 'Paint the start. Then look at its four neighbours.', `${r},${c}`);
    painted[`${r},${c}`] = 'found';
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) fill(r + a, c + b, names[`${a},${b}`]);
  };
  fill(sr, sc);
  show(`${Object.keys(painted).length} cells are painted. The two cells with ${old} on the right edge are not connected, so they stay.`);
  return frames;
};

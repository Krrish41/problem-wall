// Problem 994 on our own example: two rotten oranges in a grid of three rows.
export default () => {
  const grid = [[2, 1, 1, 0, 1], [0, 1, 0, 1, 1], [1, 1, 1, 1, 2]];
  let edge = [];
  let fresh = 0;
  grid.forEach((line, r) => line.forEach((v, c) => { if (v === 2) edge.push([r, c]); if (v === 1) fresh++; }));
  const frames = [];
  const show = (caption, now = []) => {
    const marks = {};
    grid.forEach((line, r) => line.forEach((v, c) => { if (v === 2) marks[`${r},${c}`] = 'found'; if (v === 0) marks[`${r},${c}`] = 'out'; }));
    for (const [r, c] of now) marks[`${r},${c}`] = 'on';
    frames.push({ caption, grid: { label: `fresh oranges: ${fresh}`, cells: grid.map((line) => line.map((v) => v || '')), marks } });
  };
  show('2 is rotten, 1 is fresh, an empty cell holds nothing. Both rotten ones start at the same time.', edge);
  let minutes = 0;
  while (fresh && edge.length) {
    minutes++;
    const next = [];
    for (const [r, c] of edge) {
      for (const [y, x] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (grid[y]?.[x] !== 1) continue;
        grid[y][x] = 2;
        fresh--;
        next.push([y, x]);
      }
    }
    edge = next;
    show(`Minute ${minutes}: ${next.length} more ${next.length === 1 ? 'orange rots' : 'oranges rot'}, beside those of the last minute.`, next);
  }
  show(fresh ? `${fresh} can't be reached: the answer is -1.` : `Nothing is fresh any more. The answer is ${minutes} minutes.`);
  return frames;
};

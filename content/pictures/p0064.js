// Problem 64 on our own example: 3 rows, 4 columns.
export default () => {
  const grid = [[2, 1, 4, 3], [5, 3, 1, 1], [1, 6, 2, 1]];
  const best = Array(4).fill('');
  const from = {};
  const all = grid.map((row) => row.map(() => 0));
  const frames = [];
  const show = (caption, now, boxes = {}, way = []) => frames.push({
    caption,
    grid: { label: 'the numbers', cells: grid, marks: { ...Object.fromEntries(way.map((k) => [k, 'found'])), ...(now ? { [now]: 'on' } : {}) } },
    rows: [{ label: 'best: the cheapest sum for each column', items: [...best], marks: boxes }],
  });
  show('Only right and down. Keep one row with the cheapest sums so far.');
  grid.forEach((row, r) => {
    const old = [...best];
    row.forEach((v, c) => {
      const above = r ? old[c] : Infinity;
      const left = c ? best[c - 1] : Infinity;
      const before = r + c ? Math.min(above, left) : 0;
      best[c] = before + v;
      all[r][c] = best[c];
      if (r + c) from[`${r},${c}`] = above <= left ? `${r - 1},${c}` : `${r},${c - 1}`;
    });
    if (r === 0) show(`The first row can only be reached from the left: ${best.join(', ')}.`, undefined, { 0: 'found', 1: 'found', 2: 'found', 3: 'found' });
    else row.forEach((v, c) => {
      const shown = best.map((x, i) => (i <= c ? x : old[i]));
      const text = c ? `min(${old[c]} above, ${best[c - 1]} left) + ${v} = ${best[c]}.` : `First column: only from above. ${old[0]} + ${v} = ${best[0]}.`;
      frames.push({ caption: text, grid: { label: 'the numbers', cells: grid, marks: { [`${r},${c}`]: 'on' } }, rows: [{ label: 'best: the cheapest sum for each column', items: shown, marks: { [c]: 'found', ...(c ? { [c - 1]: 'on' } : {}) } }] });
    });
  });
  const way = ['2,3'];
  while (from[way[0]]) way.unshift(from[way[0]]);
  show(`The last box is the answer: ${best[3]}. The way is ${way.map((k) => grid[k[0]][k[2]]).join(' + ')}.`, undefined, { 3: 'found' }, way);
  return frames;
};

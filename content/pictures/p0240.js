// Problem 240 on our own example: look for 10.
export default () => {
  const grid = [[2, 5, 9, 14], [3, 8, 12, 17], [6, 10, 15, 21], [11, 13, 18, 24]];
  const target = 10;
  const out = {};
  const frames = [];
  const show = (caption, marks = {}) => frames.push({ caption, grid: { label: 'sorted to the right and downwards', cells: grid, marks: { ...out, ...marks } } });
  let [r, c] = [0, 3];
  show('Look for 10. Start at the upper right: to the left it gets smaller, downwards larger.', { '0,3': 'on' });
  while (grid[r][c] !== target) {
    const v = grid[r][c];
    if (v > target) {
      for (let y = r; y < 4; y++) out[`${y},${c}`] = 'out';
      c--;
      show(`${v} is too large, and everything below it even more. This column is out. Go left to ${grid[r][c]}.`, { [`${r},${c}`]: 'on' });
    } else {
      for (let x = 0; x <= c; x++) out[`${r},${x}`] = 'out';
      r++;
      show(`${v} is too small, and everything to its left even more. This row is out. Go down to ${grid[r][c]}.`, { [`${r},${c}`]: 'on' });
    }
  }
  show(`Found ${target} after ${frames.length - 1} steps. A search through all cells could take 16.`, { [`${r},${c}`]: 'found' });
  return frames;
};

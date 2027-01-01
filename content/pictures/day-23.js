// The worked example of day 23: ways around a hole.
export default () => {
  const [rows, columns] = [3, 4];
  const hole = (r, c) => r === 1 && c === 1;
  const ways = Array.from({ length: rows }, () => Array(columns).fill(''));
  const frames = [];
  const show = (caption, now, from = []) => {
    const marks = { '1,1': 'out' };
    for (const key of from) marks[key] = 'on';
    if (now) marks[now] = 'found';
    frames.push({ caption, grid: { label: 'ways that lead to this cell', cells: ways.map((row, r) => row.map((v, c) => (hole(r, c) ? 'x' : v))), marks } });
  };
  show('Go only right and down, from the upper left to the lower right. x is a hole.');
  ways[0] = [1, 1, 1, 1];
  show('In the first row there is only one way to each cell: always to the right.', undefined, ['0,0', '0,1', '0,2', '0,3']);
  for (let r = 1; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      if (hole(r, c)) {
        ways[r][c] = 0;
        continue;
      }
      const above = ways[r - 1][c];
      const left = c ? ways[r][c - 1] : 0;
      ways[r][c] = above + left;
      show(c ? `${above}${hole(r - 1, c) ? ' through the hole' : ' from above'} plus ${left}${hole(r, c - 1) ? ' through the hole' : ' from the left'}: ${above + left}.` : `In the first column only the cell above counts: ${above}.`, `${r},${c}`, [`${r - 1},${c}`, ...(c ? [`${r},${c - 1}`] : [])]);
    }
  }
  show(`There are ${ways[rows - 1][columns - 1]} ways.`, `${rows - 1},${columns - 1}`);
  return frames;
};

// Problem 74 on our own example: find 26 in three rows of four numbers.
export default () => {
  const matrix = [[2, 4, 7, 9], [12, 15, 18, 20], [23, 26, 30, 35]];
  const target = 26;
  const cols = 4;
  let lo = 0;
  let hi = matrix.length * cols - 1;
  const frames = [];
  const show = (caption, mid, mark = 'on') => {
    const marks = {};
    for (let i = 0; i < matrix.length * cols; i++) {
      if (i < lo || i > hi) marks[`${Math.floor(i / cols)},${i % cols}`] = 'out';
    }
    if (mid !== undefined) marks[`${Math.floor(mid / cols)},${mid % cols}`] = mark;
    frames.push({ caption, grid: { label: `places ${lo} to ${hi} are left`, cells: matrix, marks } });
  };
  show(`Find ${target}. Read row by row, the places 0 to ${hi} are one sorted array.`);
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const [r, c] = [Math.floor(mid / cols), mid % cols];
    const value = matrix[r][c];
    const where = `Place ${mid}: ${mid} / ${cols} gives row ${r}, the remainder gives column ${c}.`;
    if (value === target) {
      show(`${where} There is ${value}: found.`, mid, 'found');
      break;
    }
    show(`${where} ${value} is too ${value < target ? 'small, go on behind it' : 'large, go on before it'}.`, mid);
    if (value < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return frames;
};

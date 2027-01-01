// Problem 1143 on our own example: hotel and model.
export default () => {
  const [a, b] = ['hotel', 'model'];
  const best = Array.from({ length: 6 }, () => Array(6).fill(0));
  const heads = { '0,0': 'out' };
  for (let i = 1; i < 6; i++) heads[`${i},0`] = heads[`0,${i}`] = 'out';
  const frames = [];
  const show = (caption, rows, marks = {}) => frames.push({
    caption,
    grid: {
      label: 'longest common text up to here',
      cells: best.map((line, i) => line.map((v, j) => (i === 0 ? (j ? b[j - 1] : '') : j === 0 ? a[i - 1] : i <= rows ? v : ''))),
      marks: { ...heads, ...marks },
    },
  });
  for (let i = 1; i <= 5; i++) for (let j = 1; j <= 5; j++) best[i][j] = a[i - 1] === b[j - 1] ? best[i - 1][j - 1] + 1 : Math.max(best[i - 1][j], best[i][j - 1]);
  show('Each cell answers the question for the beginnings of hotel and model that end there.', 0);
  show('h doesn\'t occur in model. The whole row is 0.', 1);
  show('o and o are the same: 0 diagonally above, plus 1. The cells to the right keep the 1.', 2, { '1,1': 'on', '2,2': 'found' });
  show('t doesn\'t occur in model. Each cell takes the larger one of above and left.', 3);
  show('e and e are the same: 1 diagonally above, plus 1 makes 2.', 4, { '3,3': 'on', '4,4': 'found' });
  show('l and l are the same: 2 diagonally above, plus 1 makes 3.', 5, { '4,4': 'on', '5,5': 'found' });
  show('The last cell is the answer: 3. The letters are o, e, l.', 5, { '2,2': 'found', '4,4': 'found', '5,5': 'found' });
  return frames;
};

// The worked example of day 24: the longest common stretch of two words.
export default () => {
  const [a, b] = ['stone', 'tones'];
  const size = Array.from({ length: 6 }, () => Array(6).fill(0));
  const heads = { '0,0': 'out' };
  for (let i = 1; i < 6; i++) heads[`${i},0`] = heads[`0,${i}`] = 'out';
  const frames = [];
  const show = (caption, rows, marks = {}) => frames.push({
    caption,
    grid: {
      label: 'common stretch that ends here',
      cells: size.map((line, i) => line.map((v, j) => (i === 0 ? (j ? b[j - 1] : '') : j === 0 ? a[i - 1] : i <= rows ? v : ''))),
      marks: { ...heads, ...marks },
    },
  });
  show('Each cell compares one letter of stone with one letter of tones.', 0);
  for (let i = 1; i <= 5; i++) {
    const marks = {};
    let text = '';
    for (let j = 1; j <= 5; j++) {
      if (a[i - 1] !== b[j - 1]) continue;
      const before = size[i - 1][j - 1];
      size[i][j] = before + 1;
      marks[`${i},${j}`] = 'found';
      if (before) marks[`${i - 1},${j - 1}`] = 'on';
      text = before ? `${a[i - 1]} and ${b[j - 1]} are the same: ${before} diagonally above, plus 1 makes ${before + 1}.` : `${a[i - 1]} and ${b[j - 1]} are the same, nothing before them: 1. All others get 0.`;
    }
    show(text, i, marks);
  }
  show('The largest cell is 4. Go back along the diagonal: tone.', 5, { '2,1': 'found', '3,2': 'found', '4,3': 'found', '5,4': 'found' });
  return frames;
};

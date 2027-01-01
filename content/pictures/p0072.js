// Problem 72 on our own example: boat becomes coast.
export default () => {
  const [a, b] = ['boat', 'coast'];
  const cost = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i + j));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      cost[i][j] = a[i - 1] === b[j - 1] ? cost[i - 1][j - 1] : 1 + Math.min(cost[i - 1][j - 1], cost[i - 1][j], cost[i][j - 1]);
    }
  }
  const heads = { '0,0': 'out' };
  for (let i = 0; i <= a.length; i++) heads[`${i + 1},0`] = 'out';
  for (let j = 0; j <= b.length; j++) heads[`0,${j + 1}`] = 'out';
  const frames = [];
  // In the picture a cell stands one further down and one further right than in the table.
  const show = (caption, rows, marks = {}) => frames.push({
    caption,
    grid: {
      label: 'steps from boat (left) to coast (top)',
      cells: [['', '', ...b], ...cost.map((line, i) => [i ? a[i - 1] : '', ...line.map((v, j) => (i === 0 || j === 0 || i <= rows ? v : ''))])],
      marks: { ...heads, ...Object.fromEntries(Object.entries(marks).map(([k, v]) => [k.split(',').map((x) => Number(x) + 1).join(','), v])) },
    },
  });
  show('The border: from an empty word add all letters, to an empty word remove all letters.', 0);
  show('b and c differ. Replace costs 1 + 0, remove 1 + 1, add 1 + 1. The best is 1.', 1, { '0,0': 'on', '0,1': 'on', '1,0': 'on', '1,1': 'found' });
  show('o and o are the same. Take the 1 from diagonally above, no extra cost.', 2, { '1,1': 'on', '2,2': 'found' });
  show('a and a are the same: 1 again. So boa becomes coa with 1 step.', 3, { '2,2': 'on', '3,3': 'found' });
  show('In the same row: to get coas, add an s. 1 on the left, plus 1 makes 2.', 3, { '3,3': 'on', '3,4': 'found' });
  show('t and t are the same: 2 from diagonally above.', 4, { '3,4': 'on', '4,5': 'found' });
  show('The answer is 2: replace b by c, and add an s.', 4, { '1,1': 'found', '2,2': 'found', '3,3': 'found', '3,4': 'found', '4,5': 'found' });
  return frames;
};

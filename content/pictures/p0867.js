// Problem 867 on our own example: 2 rows and 3 columns.
export default () => {
  const a = [[3, 8, 5], [1, 9, 4]];
  const turned = Array.from({ length: 3 }, () => ['', '']);
  const frames = [];
  const gap = {};
  for (let r = 0; r < 3; r++) gap[`${r},3`] = 'out';
  for (let c = 0; c < 3; c++) gap[`2,${c}`] = 'out';
  const show = (caption, marks = {}) => frames.push({
    caption,
    grid: { label: 'left: the grid, right: the result', cells: [0, 1, 2].map((r) => [...(a[r] ?? ['', '', '']), '', ...turned[r]]), marks: { ...gap, ...marks } },
  });
  show('2 rows and 3 columns become 3 rows and 2 columns.');
  turned[0][0] = 3;
  show('Row 0, column 0 stays where it is.', { '0,0': 'on', '0,4': 'found' });
  turned[1][0] = 8;
  show('The 8 stands in row 0, column 1. It goes to row 1, column 0.', { '0,1': 'on', '1,4': 'found' });
  turned[2][0] = 5;
  show('So row 0 becomes column 0.', { '0,0': 'on', '0,1': 'on', '0,2': 'on', '0,4': 'found', '1,4': 'found', '2,4': 'found' });
  for (let c = 0; c < 3; c++) turned[c][1] = a[1][c];
  show('And row 1 becomes column 1.', { '1,0': 'on', '1,1': 'on', '1,2': 'on', '0,5': 'found', '1,5': 'found', '2,5': 'found' });
  return frames;
};

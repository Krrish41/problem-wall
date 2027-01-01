// The worked example of day 30: the rising diagonals of a grid.
export default () => {
  const a = [[4, 7, 1, 8], [2, 9, 5, 3], [6, 1, 8, 2]];
  const frames = [];
  const done = {};
  const show = (caption, cells, marks, list) => frames.push({
    caption,
    grid: { label: 'the grid', cells, marks },
    rows: [{ label: 'the list of this diagonal', items: list.length ? list : [''] }],
  });
  show('Read this grid along its rising diagonals.', a, {}, []);
  show('Write r + c into each cell. Along a rising diagonal it is the same number.', a.map((row, r) => row.map((_, c) => r + c)), { '0,2': 'on', '1,1': 'on', '2,0': 'on' }, []);
  for (let sum = 0; sum <= 5; sum++) {
    const now = {};
    const list = [];
    a.forEach((row, r) => row.forEach((v, c) => {
      if (r + c === sum) {
        now[`${r},${c}`] = 'found';
        list.push(v);
      }
    }));
    show(`r + c = ${sum}: ${list.join(', ')}.`, a, { ...done, ...now }, list);
    for (const k of Object.keys(now)) done[k] = 'out';
  }
  return frames;
};

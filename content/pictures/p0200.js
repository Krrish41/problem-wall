// Problem 200 on our own example: four islands.
export default () => {
  const grid = ['11001', '01011', '00000', '10110'].map((line) => [...line]);
  const done = {};
  const frames = [];
  let count = 0;
  const show = (caption, marks = {}) => frames.push({ caption, grid: { label: `islands so far: ${count}`, cells: grid.map((line) => [...line]), marks: { ...done, ...marks } } });
  const sink = (r, c, cells) => {
    if (grid[r]?.[c] !== '1') return cells;
    grid[r][c] = '0';
    cells.push(`${r},${c}`);
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) sink(r + a, c + b, cells);
    return cells;
  };
  show('1 is land, 0 is water. Go through the cells row by row.');
  grid.forEach((line, r) => line.forEach((_, c) => {
    if (grid[r][c] !== '1') return;
    count++;
    show(`Row ${r}, column ${c} is land. Nobody has counted it yet: island ${count}.`, { [`${r},${c}`]: 'on' });
    const cells = sink(r, c, []);
    show(cells.length > 1 ? `Sink everything connected to it, ${cells.length} cells, so that it isn't counted again.` : 'It has no land beside it. Sink this one cell.', Object.fromEntries(cells.map((k) => [k, 'found'])));
    for (const k of cells) done[k] = 'out';
  }));
  show(`All cells are checked. There were ${count} islands.`);
  return frames;
};

// Problem 79 on our own example: find "band" in a grid with a dead end.
export default () => {
  const grid = ['ban', 'axd', 'nks'].map((line) => [...line]);
  const word = 'band';
  const frames = [];
  const show = (caption, path, mark = 'on') => frames.push({
    caption,
    grid: { label: `looking for "${word}"`, cells: grid, marks: Object.fromEntries(path.map(([r, c]) => [`${r},${c}`, mark])) },
  });
  const names = ['below', 'above', 'to the right', 'to the left'];
  const walk = (r, c, path, how) => {
    const here = [...path, [r, c]];
    const text = word.slice(0, here.length);
    if (here.length === word.length) {
      show(`${grid[r][c]} lies ${how}. "${word}" is complete: the answer is true.`, here, 'found');
      return true;
    }
    const next = word[here.length];
    show(path.length ? `${grid[r][c]} lies ${how}: "${text}". Now look for ${next}.` : `Start at ${grid[r][c]}. Look for ${next} beside it.`, here);
    for (const [n, [a, b]] of [[1, 0], [-1, 0], [0, 1], [0, -1]].entries()) {
      const [y, x] = [r + a, c + b];
      if (grid[y]?.[x] !== next || here.some(([p, q]) => p === y && q === x)) continue;
      if (walk(y, x, here, names[n])) return true;
      show(`"${word.slice(0, here.length + 1)}" led nowhere. Take the last ${next} back and try the other neighbours.`, here);
    }
    return false;
  };
  walk(0, 0, []);
  return frames;
};

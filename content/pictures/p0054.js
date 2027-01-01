// Problem 54 on our own example: the letters of a grid, read in a spiral.
export default () => {
  const a = [[...'spir'], [...'rixa'], [...'taml']];
  let [top, bottom, left, right] = [0, 2, 0, 3];
  const done = {};
  const out = [];
  const frames = [];
  const show = (caption, now = {}) => {
    frames.push({
      caption,
      grid: { label: 'letters and not numbers, so that you can read the result', cells: a, marks: { ...done, ...now } },
      rows: [{ label: 'top, bottom, left, right', items: [top, bottom, left, right] }],
    });
    for (const k of Object.keys(now)) done[k] = 'out';
  };
  show('Four borders enclose what is still to be read.');
  const read = (cells) => {
    const now = {};
    for (const [r, c] of cells) {
      out.push(a[r][c]);
      now[`${r},${c}`] = 'found';
    }
    return [cells.map(([r, c]) => a[r][c]).join(''), now];
  };
  const range = (from, to) => Array.from({ length: Math.abs(to - from) + 1 }, (_, i) => from + i * Math.sign(to - from || 1));
  let [text, now] = read(range(left, right).map((c) => [top, c]));
  top++;
  show(`The top row to the right: ${text}. Then top = ${top}.`, now);
  [text, now] = read(range(top, bottom).map((r) => [r, right]));
  right--;
  show(`The right side down: ${text}. Then right = ${right}.`, now);
  [text, now] = read(range(right, left).map((c) => [bottom, c]));
  bottom--;
  show(`The bottom row to the left: ${text}. Then bottom = ${bottom}.`, now);
  [text, now] = read(range(bottom, top).map((r) => [r, left]));
  left++;
  show(`The left side up: ${text}. Then left = ${left}.`, now);
  [text, now] = read(range(left, right).map((c) => [top, c]));
  top++;
  show(`Second round, the top row: ${text}. Then top = ${top}, and that is more than bottom. Stop.`, now);
  show(`All together: ${out.join('')}.`);
  return frames;
};

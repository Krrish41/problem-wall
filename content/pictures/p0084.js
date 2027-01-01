// Problem 84 on our own example: six bars, drawn as columns of a grid.
export default () => {
  const heights = [3, 1, 3, 4, 2, 2];
  const n = heights.length;
  const high = Math.max(...heights);
  const rising = [];
  let best = 0;
  const frames = [];
  const show = (caption, at, box) => {
    const marks = {};
    const cells = Array.from({ length: high }, (_, r) => heights.map((h, c) => {
      const level = high - r;
      if (level > h) marks[`${r},${c}`] = 'out';
      else if (box && c >= box.from && c <= box.to && level <= box.height) marks[`${r},${c}`] = 'found';
      else if (c === at) marks[`${r},${c}`] = 'on';
      return level === h ? h : '';
    }));
    frames.push({
      caption,
      grid: { label: 'the bars, with their heights at the top', cells, marks },
      rows: [{ label: 'stack: positions with rising heights', items: rising.length ? [...rising] : [''] }],
    });
  };
  show('Every bar is the height of one rectangle. It reaches until a lower bar stops it.');
  for (let i = 0; i <= n; i++) {
    const now = i === n ? 0 : heights[i];
    while (rising.length && heights[rising.at(-1)] > now) {
      const at = rising.pop();
      const left = rising.length ? rising.at(-1) : -1;
      const area = heights[at] * (i - left - 1);
      best = Math.max(best, area);
      show(`${i === n ? 'The end' : `Bar ${i}, height ${now},`} stops bar ${at}. Height ${heights[at]}, width ${i - left - 1}: area ${area}. Best so far: ${best}.`, i, { from: left + 1, to: i - 1, height: heights[at] });
    }
    rising.push(i);
    if (i < n) show(`Bar ${i} goes on the stack. ${rising.length > 1 ? `Bar ${rising.at(-2)} below it is not higher.` : 'Nothing lower lies to its left.'}`, i);
  }
  rising.pop();
  show(`The stack is empty. The largest rectangle has the area ${best}.`);
  return frames;
};

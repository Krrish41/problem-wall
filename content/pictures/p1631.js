// Problem 1631 on our own example: a grid of 3 x 3 heights.
export default () => {
  const h = [[4, 5, 9], [3, 8, 6], [2, 4, 5]];
  const n = 3;
  const effort = h.map((row) => row.map(() => Infinity));
  effort[0][0] = 0;
  const from = {};
  const done = new Set();
  let queue = [[0, 0, 0]];
  const frames = [];
  const show = (caption, now, way = []) => {
    const marks = Object.fromEntries([...done].map((k) => [k, 'out']));
    if (now) marks[now] = 'on';
    for (const k of way) marks[k] = 'found';
    frames.push({
      caption,
      grid: { label: 'heights', cells: h, marks },
      rows: [{ label: 'efforts in the queue', items: queue.length ? queue.map(([e]) => e) : [''] }],
    });
  };
  show('The effort of a way is its largest step up or down. Start in the upper left corner with 0.');
  while (true) {
    const [e, r, c] = queue.shift();
    const key = `${r},${c}`;
    if (r === n - 1 && c === n - 1) {
      const way = [key];
      while (from[way[0]]) way.unshift(from[way[0]]);
      show(`The goal comes out with effort ${e}. The way goes over the heights ${way.map((k) => h[k[0]][k[2]]).join(', ')}.`, undefined, way);
      return frames;
    }
    if (e > effort[r][c]) continue;
    const news = [];
    for (const [dy, dx] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
      const [y, x] = [r + dy, c + dx];
      if (h[y]?.[x] === undefined) continue;
      const next = Math.max(e, Math.abs(h[y][x] - h[r][c]));
      if (next >= effort[y][x]) continue;
      effort[y][x] = next;
      from[`${y},${x}`] = key;
      queue.push([next, y, x]);
      news.push(`${h[y][x]} with max(${e}, ${Math.abs(h[y][x] - h[r][c])}) = ${next}`);
    }
    queue.sort((a, b) => a[0] - b[0]);
    show(`Height ${h[r][c]} comes out with effort ${e}. ${news.length ? `It reaches ${news.join(' and ')}.` : 'It improves nothing.'}`, key);
    done.add(key);
  }
};

// The worked example of day 22: the tallest truck from 0 to 4.
export default () => {
  const spots = [[0, 1], [1.5, 0], [1.5, 2], [3, 1], [4.5, 1]];
  const roads = [[0, 1, 4], [0, 2, 7], [1, 2, 5], [1, 3, 9], [2, 3, 3], [3, 4, 6]];
  const best = [Infinity, 0, 0, 0, 0];
  const from = {};
  const done = [];
  let queue = [0];
  const frames = [];
  const name = (v) => (v === Infinity ? 'any' : v);
  const show = (caption, now, way = []) => frames.push({
    caption,
    tree: { edges: roads.map(([a, b]) => [a, b]), nodes: spots.map(([x, y], i) => ({ id: i, x, y, text: String(i), under: best[i] ? String(name(best[i])) : '', mark: way.includes(i) ? 'found' : i === now ? 'on' : done.includes(i) ? 'out' : '' })) },
    rows: [
      { label: 'roads', items: roads.map(([a, b]) => `${a}-${b}`), marks: now === undefined ? {} : Object.fromEntries(roads.flatMap(([a, b], i) => (a === now || b === now ? [[i, 'on']] : []))) },
      { label: 'height of the bridge', items: roads.map(([, , h]) => h) },
    ],
  });
  show('Each road has a bridge. A way is as good as its lowest bridge. How tall may the truck be from 0 to 4?');
  while (queue.length) {
    queue.sort((a, b) => best[b] - best[a]);
    const now = queue.shift();
    if (now === 4) {
      const way = [4];
      while (from[way[0]] !== undefined) way.unshift(from[way[0]]);
      show(`4 comes out with ${best[4]}. That is final: the truck may be ${best[4]} tall, on the way ${way.join(', ')}.`, undefined, way);
      break;
    }
    const news = [];
    for (const [a, b, h] of roads) {
      if (a !== now && b !== now) continue;
      const other = a === now ? b : a;
      const next = Math.min(best[now], h);
      if (done.includes(other) || next <= best[other]) continue;
      news.push(best[other] ? `${other} with ${next}, better than ${best[other]}` : `${other} with ${next}`);
      best[other] = next;
      from[other] = now;
      if (!queue.includes(other)) queue.push(other);
    }
    show(now ? `${now} comes out with ${best[now]}. It reaches ${news.join(', and ')}.` : `Start at 0. It reaches ${news.join(', and ')}.`, now);
    done.push(now);
  }
  return frames;
};

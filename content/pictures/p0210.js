// Problem 210 on our own example: an order for five courses.
export default () => {
  const places = [[0, 0], [1.6, 0], [0, 1.4], [1.6, 1.4], [3.2, 0.7]];
  const pairs = [[1, 0], [3, 0], [3, 2], [4, 1], [4, 3]];      // [a, b]: a needs b
  const missing = places.map((_, i) => pairs.filter(([a]) => a === i).length);
  const ready = places.map((_, i) => i).filter((i) => missing[i] === 0);
  const order = [];
  const frames = [];
  const show = (caption, now) => frames.push({
    caption,
    tree: {
      arrows: true,
      nodes: places.map(([x, y], i) => ({ id: i, x, y, text: String(i), under: `needs ${missing[i]}`, mark: i === now ? 'on' : order.includes(i) ? 'found' : '' })),
      edges: pairs.map(([a, b]) => [b, a]),
    },
    rows: [
      { label: 'queue: can be taken now', items: ready.length ? [...ready] : [''] },
      { label: 'order', items: [...order, ...Array(places.length - order.length).fill('')] },
    ],
  });
  show(`An arrow goes from a course to one that needs it. ${ready.join(' and ')} need nothing: into the queue.`);
  while (ready.length) {
    const now = ready.shift();
    order.push(now);
    const waiting = pairs.filter(([, b]) => b === now).map(([a]) => a);
    const free = waiting.filter((a) => --missing[a] === 0);
    ready.push(...free);
    show(`Take ${now}. ${waiting.length ? `One thing less is missing for ${waiting.join(' and ')}.` : 'Nobody waits for it.'}${free.length ? ` ${free.join(' and ')} can go into the queue.` : ''}`, now);
  }
  show(`All ${order.length} courses came out, so this order works.`);
  return frames;
};

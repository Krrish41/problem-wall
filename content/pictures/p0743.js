// Problem 743 on our own example: the signal starts at 1.
export default () => {
  const spots = { 1: [0, 1], 2: [1.6, 2], 3: [1.6, 0], 4: [3.2, 1] };
  const times = [[1, 2, 4], [1, 3, 1], [3, 2, 2], [2, 4, 3], [3, 4, 7]];
  const done = {};
  let queue = [[1, 0]];
  const frames = [];
  const show = (caption, now) => frames.push({
    caption,
    tree: { arrows: true, edges: times.map(([a, b]) => [a - 1, b - 1]), nodes: Object.entries(spots).map(([v, [x, y]]) => ({ id: Number(v), x, y, text: v, under: done[v] === undefined ? '' : `time ${done[v]}`, mark: Number(v) === now ? 'on' : done[v] === undefined ? '' : 'found' })) },
    rows: [
      { label: 'connections', items: times.map(([a, b]) => `${a}→${b}`), marks: now === undefined ? {} : Object.fromEntries(times.flatMap(([a], i) => (a === now ? [[i, 'on']] : []))) },
      { label: 'their times', items: times.map(([, , t]) => t) },
    ],
  });
  show('The signal starts at 1. When has it reached all four computers?');
  while (queue.length) {
    queue.sort((a, b) => a[1] - b[1]);
    const [v, time] = queue.shift();
    if (done[v] !== undefined) {
      show(`An entry for ${v} with time ${time} comes out. ${v} was finished at time ${done[v]}, so skip it.`, v);
      continue;
    }
    done[v] = time;
    const next = times.filter(([a]) => a === v).map(([, b, t]) => [b, time + t]);
    queue = [...queue, ...next];
    const last = Object.keys(done).length === 4;
    show(`${v} comes out with time ${time}, and that is final. ${last ? `It is the last one, so the answer is ${time}.` : `Into the queue: ${next.map(([b, t]) => `${b} with ${t}`).join(', ')}.`}`, v);
    if (last) break;
  }
  return frames;
};

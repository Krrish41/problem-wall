// Problem 56 on our own example: join overlapping intervals.
export default () => {
  const sorted = [[6, 9], [1, 3], [2, 5], [7, 8]].sort((a, b) => a[0] - b[0]);
  const out = [];
  const frames = [];
  const show = (caption, at) => frames.push({
    caption,
    spans: {
      label: 'the answer in the top line, below it the intervals sorted by start',
      range: [0, 10],
      spans: [
        ...sorted.map(([from, to], i) => ({ from, to, lane: i + 1, mark: i === at ? 'on' : i < at ? 'out' : '' })),
        ...out.map(([from, to]) => ({ from, to, lane: 0, mark: 'found' })),
      ],
    },
  });
  show('Sort the intervals by their start. The answer is still empty.', -1);
  sorted.forEach(([from, to], i) => {
    const last = out.at(-1);
    if (!last) {
      out.push([from, to]);
      show(`${from} to ${to} is the first: put it into the answer.`, i);
    } else if (last[1] < from) {
      show(`${from} to ${to} starts after ${last[1]}, the last end: a gap.`, i);
      out.push([from, to]);
      show(`So ${from} to ${to} begins a new interval in the answer.`, i);
    } else {
      show(`${from} to ${to} starts before ${last[1]}, the last end: they overlap.`, i);
      const old = last[1];
      last[1] = Math.max(old, to);
      show(to > old ? `It reaches further, so the end moves from ${old} to ${to}.` : `It ends at ${to}, inside the last one. The end stays at ${old}.`, i);
    }
  });
  show(`${sorted.length} intervals became ${out.length}.`, sorted.length);
  return frames;
};

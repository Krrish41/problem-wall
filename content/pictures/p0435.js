// Problem 435 on our own example: keep as many intervals as possible.
export default () => {
  const sorted = [[1, 9], [4, 6], [2, 3], [6, 8], [3, 5]].sort((a, b) => a[1] - b[1]);
  const marks = sorted.map(() => '');
  const frames = [];
  const show = (caption) => frames.push({
    caption,
    spans: { label: 'sorted by end', range: [0, 10], spans: sorted.map(([from, to], lane) => ({ from, to, lane, mark: marks[lane] })) },
  });
  show('Sort by end. Whoever ends first leaves the most room for the others.');
  let end = -Infinity;
  let kept = 0;
  sorted.forEach(([from, to], i) => {
    marks[i] = 'on';
    show(i ? `${from} to ${to}: does it start at ${end} or later?` : `${from} to ${to} ends first of all.`);
    if (from >= end) {
      marks[i] = 'found';
      end = to;
      kept++;
      show(`${i ? 'Yes, keep' : 'Keep'} it. The next one may start at ${end}.`);
    } else {
      marks[i] = 'out';
      show('No, it overlaps the last one we kept. Remove it.');
    }
  });
  show(`${kept} can stay, so ${sorted.length - kept} have to go.`);
  return frames;
};

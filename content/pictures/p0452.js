// Problem 452 on our own example: five balloons.
export default () => {
  const sorted = [[1, 4], [3, 7], [6, 9], [8, 12], [2, 3]].sort((a, b) => a[1] - b[1]);
  const marks = sorted.map(() => '');
  const arrows = [];
  const frames = [];
  const show = (caption) => frames.push({
    caption,
    spans: { label: 'sorted by end', range: [0, 13], spans: sorted.map(([from, to], lane) => ({ from, to, lane, mark: marks[lane] })) },
    rows: [{ label: 'arrows at', items: arrows.length ? [...arrows] : [''] }],
  });
  show('Sort by end. The balloon that ends first needs an arrow in any case.');
  sorted.forEach(([from, to], i) => {
    if (arrows.length && from <= arrows.at(-1)) {
      marks[i] = 'found';
      show(`${from} to ${to} starts at ${from}. That isn't after ${arrows.at(-1)}, so it has burst already.`);
    } else {
      const last = arrows.at(-1);
      arrows.push(to);
      marks[i] = 'on';
      show(`${from} to ${to} ${last === undefined ? 'is the first' : `starts after ${last}`}. Shoot at its right edge: ${to}.`);
      marks[i] = 'found';
    }
  });
  show(`All have burst. ${arrows.length} arrows are enough: at ${arrows.join(' and ')}.`);
  return frames;
};

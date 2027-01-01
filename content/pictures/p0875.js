// Problem 875 on our own example: piles of 4, 9 and 5 within 7 hours.
export default () => {
  const piles = [4, 9, 5];
  const h = 7;
  let lo = 1;
  let hi = Math.max(...piles);
  const speeds = Array.from({ length: hi }, (_, i) => i + 1);
  const frames = [];
  const show = (caption, mid, hours, done) => {
    const marks = {};
    speeds.forEach((s, i) => { if (s < lo || s > hi) marks[i] = 'out'; });
    if (mid) marks[mid - 1] = 'on';
    if (done) marks[lo - 1] = 'found';
    frames.push({
      caption,
      rows: [
        { label: 'piles', items: piles },
        { label: 'hours for each pile', items: hours ?? piles.map(() => '') },
        { label: 'speeds', items: speeds, marks, pointers: mid ? { lo: lo - 1, mid: mid - 1, hi: hi - 1 } : { lo: lo - 1, hi: hi - 1 } },
      ],
    });
  };
  show(`Which is the slowest speed that finishes within ${h} hours? The largest pile is the upper limit.`);
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const hours = piles.map((p) => Math.ceil(p / mid));
    const all = hours.reduce((a, b) => a + b);
    show(`Speed ${mid}: ${hours.join(' + ')} = ${all} hours. ${all <= h ? `Enough, so hi = ${mid}.` : `Too slow, so lo = ${mid + 1}.`}`, mid, hours);
    if (all <= h) hi = mid;
    else lo = mid + 1;
  }
  show(`lo and hi meet: speed ${lo} is the slowest that is enough.`, undefined, piles.map((p) => Math.ceil(p / lo)), true);
  return frames;
};

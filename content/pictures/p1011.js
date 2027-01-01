// Problem 1011 on our own example: five packages in three days.
export default () => {
  const weights = [4, 2, 5, 1, 3];
  const days = 3;
  let lo = Math.max(...weights);
  let hi = weights.reduce((a, b) => a + b);
  const from = lo;
  const sizes = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const frames = [];
  const plan = (size) => {
    let day = 1;
    let load = 0;
    return weights.map((w) => {
      if (load + w > size) { day++; load = 0; }
      load += w;
      return day;
    });
  };
  const show = (caption, mid, used, done) => {
    const marks = {};
    sizes.forEach((s, i) => { if (s < lo || s > hi) marks[i] = 'out'; });
    if (mid) marks[mid - from] = 'on';
    if (done) marks[lo - from] = 'found';
    frames.push({
      caption,
      rows: [
        { label: 'packages', items: weights },
        { label: 'goes on day', items: used ?? weights.map(() => '') },
        { label: 'capacities', items: sizes, marks, pointers: mid ? { lo: lo - from, mid: mid - from, hi: hi - from } : { lo: lo - from, hi: hi - from } },
      ],
    });
  };
  show(`Which is the smallest ship for ${days} days? At least the heaviest package, ${lo}, at most everything together, ${hi}.`);
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const used = plan(mid);
    const last = used.at(-1);
    show(`Capacity ${mid} needs ${last} days. ${last <= days ? `Enough, so hi = ${mid}.` : `Too many, so lo = ${mid + 1}.`}`, mid, used);
    if (last <= days) hi = mid;
    else lo = mid + 1;
  }
  show(`lo and hi meet: capacity ${lo} is the smallest that is enough.`, undefined, plan(lo), true);
  return frames;
};

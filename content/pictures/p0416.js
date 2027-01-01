// Problem 416 on our own example: five numbers with the total 16.
export default () => {
  const nums = [4, 2, 3, 6, 1];
  const half = 8;
  const can = [true, ...Array(half).fill(false)];
  const frames = [];
  const show = (caption, i, fresh = []) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, marks: i === undefined ? {} : { [i]: 'on' } },
      {
        label: 'sums from 0 to 8 that are possible',
        items: can.map((_, s) => s),
        marks: Object.fromEntries(can.map((ok, s) => [s, fresh.includes(s) ? 'on' : ok ? 'found' : 'out'])),
      },
    ],
  });
  show('The total is 16, so look for some numbers with the sum 8. At first only 0 is possible: take nothing.');
  nums.forEach((x, i) => {
    const fresh = [];
    for (let s = half; s >= x; s--) {
      if (can[s - x] && !can[s]) {
        can[s] = true;
        fresh.unshift(s);
      }
    }
    show(fresh.length ? `Take ${x} or leave it. New: ${fresh.join(', ')}.` : `Take ${x} or leave it. There is nothing new.`, i, fresh);
  });
  show('8 is possible, for example 2 + 6. The others, 4 + 3 + 1, make 8 as well: true.');
  return frames;
};

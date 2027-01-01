// Problem 162 on our own example: always go uphill.
export default () => {
  const nums = [9, 6, 2, 4, 7, 8, 5, 1];
  let lo = 0;
  let hi = nums.length - 1;
  const frames = [];
  const show = (caption, pointers, marks = {}) => frames.push({
    caption,
    rows: [{ label: 'numbers', items: nums, index: true, pointers, marks: { ...Object.fromEntries(nums.flatMap((_, i) => (i < lo || i > hi ? [[i, 'out']] : []))), ...marks } }],
  });
  show('Find one number that is larger than both neighbours. Outside everything counts as smaller.', { lo, hi });
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const names = {};
    for (const [name, at] of [['lo', lo], ['mid', mid], ['hi', hi]]) {
      const same = Object.keys(names).find((k) => names[k] === at);
      if (same) {
        delete names[same];
        names[`${same}, ${name}`] = at;
      } else names[name] = at;
    }
    const up = nums[mid] < nums[mid + 1];
    show(up ? `${nums[mid]} is smaller than ${nums[mid + 1]}: uphill to the right. A peak must be there, so lo = ${mid + 1}.` : `${nums[mid]} is larger than ${nums[mid + 1]}: the peak is ${nums[mid]} or further left, so hi = ${mid}.`, names, { [mid]: 'on', [mid + 1]: 'on' });
    if (up) lo = mid + 1;
    else hi = mid;
  }
  show(`lo and hi meet at place ${lo}. ${nums[lo]} is larger than ${nums[lo - 1]} and ${nums[lo + 1]}. The 9 at place 0 would be right, too.`, { 'lo, hi': lo }, { [lo]: 'found' });
  return frames;
};

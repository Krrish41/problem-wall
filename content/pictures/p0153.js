// Problem 153 on our own example: seven numbers, turned by three.
export default () => {
  const nums = [14, 17, 21, 2, 5, 9, 11];
  let lo = 0;
  let hi = nums.length - 1;
  const frames = [];
  const show = (caption, pointers, marks = {}) => frames.push({
    caption,
    rows: [{ label: 'numbers', items: nums, index: true, pointers, marks: { ...Object.fromEntries(nums.flatMap((_, i) => (i < lo || i > hi ? [[i, 'out']] : []))), ...marks } }],
  });
  show('A front part with large numbers, then a back part with small ones. Where does the back part begin?', { lo, hi });
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const large = nums[mid] > nums[hi];
    show(large ? `${nums[mid]} is larger than ${nums[hi]} at the end: still in the front part. So lo = ${mid + 1}.` : `${nums[mid]} isn't larger than ${nums[hi]}: in the back part. It can be the smallest, so hi = ${mid}.`, { lo, mid, hi }, { [mid]: 'on', [hi]: 'on' });
    if (large) lo = mid + 1;
    else hi = mid;
  }
  show(`lo and hi meet at place ${lo}. The smallest number is ${nums[lo]}.`, { lo, hi }, { [lo]: 'found' });
  return frames;
};

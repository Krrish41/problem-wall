// Problem 34 on our own example: the first and last 5.
export default () => {
  const nums = [2, 5, 5, 5, 8, 9];
  const target = 5;
  const frames = [];
  const view = (caption, marks, pointers) => frames.push({ caption, rows: [{ items: [...nums, ''], index: true, marks, pointers }] });
  const first = (x) => {
    let lo = 0;
    let hi = nums.length;
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      const marks = {};
      for (let i = 0; i <= nums.length; i++) if (i < lo || i > hi) marks[i] = 'out';
      marks[mid] = 'on';
      const small = nums[mid] < x;
      view(`Search for the first number that is at least ${x}: ${nums[mid]} is ${small ? `too small, so lo = ${mid + 1}` : `large enough, so hi = ${mid}`}.`, marks, { lo, mid, hi });
      if (small) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  view(`Find the first and the last ${target}. All of them stand side by side.`, {}, {});
  const start = first(target);
  view(`The first number that is at least ${target} stands at ${start}, and it is a ${nums[start]}. That is the first index.`, { [start]: 'found' }, { start });
  const end = first(target + 1);
  view(`Numbers of at least ${target + 1} begin at ${end}. So the last ${target} stands at ${end - 1}.`, Object.fromEntries(nums.map((_, i) => [i, i >= start && i < end ? 'found' : ''])), { start, last: end - 1 });
  return frames;
};

// Problem 35 on our own example: where does 7 belong?
export default () => {
  const nums = [1, 4, 6, 9, 13, 20];
  const target = 7;
  let lo = 0;
  let hi = nums.length;
  const frames = [];
  const show = (caption, mid, found) => {
    const marks = {};
    for (let i = 0; i <= nums.length; i++) if (i < lo || i > hi) marks[i] = 'out';
    if (mid !== undefined) marks[mid] = 'on';
    if (found) marks[lo] = 'found';
    frames.push({ caption, rows: [{ items: [...nums, ''], index: true, marks, pointers: mid === undefined ? { lo, hi } : { lo, mid, hi } }] });
  };
  show(`Where does ${target} belong? The empty box stands for "after the last number".`);
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const small = nums[mid] < target;
    show(small
      ? `${nums[mid]} is smaller than ${target}: the place lies behind it, so lo = ${mid + 1}.`
      : `${nums[mid]} is not smaller than ${target}: it may be the place, so hi = ${mid}.`, mid);
    if (small) lo = mid + 1;
    else hi = mid;
  }
  show(`lo and hi meet at ${lo}. ${target} belongs there, before ${nums[lo] ?? 'nothing'}.`, undefined, true);
  return frames;
};

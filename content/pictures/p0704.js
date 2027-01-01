// Problem 704 on our own example: find 33 in eight sorted numbers.
export default () => {
  const nums = [2, 6, 9, 14, 21, 27, 33, 40];
  const target = 33;
  let lo = 0;
  let hi = nums.length - 1;
  const frames = [];
  const show = (caption, mid, mark = 'on') => {
    const marks = {};
    nums.forEach((_, i) => { if (i < lo || i > hi) marks[i] = 'out'; });
    if (mid !== undefined) marks[mid] = mark;
    frames.push({ caption, rows: [{ items: nums, index: true, marks, pointers: mid === undefined ? { lo, hi } : { lo, mid, hi } }] });
  };
  show(`Find ${target}. If it is there, it lies between lo and hi.`);
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) {
      show(`mid = ${mid} holds ${nums[mid]}. Found: the answer is ${mid}.`, mid, 'found');
      break;
    }
    const small = nums[mid] < target;
    show(`mid = ${mid} holds ${nums[mid]}, too ${small ? 'small' : 'large'}. It and everything to its ${small ? 'left' : 'right'} can go.`, mid);
    if (small) lo = mid + 1;
    else hi = mid - 1;
    show(`So ${small ? `lo = ${lo}` : `hi = ${hi}`}. ${hi - lo + 1} numbers are left.`);
  }
  return frames;
};

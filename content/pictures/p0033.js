// Problem 33 on our own example: find 5 in a rotated array.
export default () => {
  const nums = [12, 15, 18, 2, 5, 7, 9];
  const target = 5;
  let lo = 0;
  let hi = nums.length - 1;
  const frames = [];
  const show = (caption, mid, window, mark = 'on') => {
    const marks = {};
    nums.forEach((_, i) => { if (i < lo || i > hi) marks[i] = 'out'; });
    if (mid !== undefined) marks[mid] = mark;
    frames.push({ caption, rows: [{ items: nums, index: true, marks, window, pointers: mid === undefined ? { lo, hi } : { lo, mid, hi } }] });
  };
  show(`Find ${target}. The array is sorted, but it was rotated: after 18 it starts again with 2.`, undefined, [0, -1]);
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) {
      show(`mid holds ${target}. Found at index ${mid}.`, mid, [0, -1], 'found');
      break;
    }
    const left = nums[lo] <= nums[mid];
    const [a, b] = left ? [lo, mid] : [mid, hi];
    show(left
      ? `${nums[lo]} is not larger than ${nums[mid]}: the left half is in order.`
      : `${nums[lo]} is larger than ${nums[mid]}: the break is on the left, so the right half is in order.`, mid, [a, b]);
    const inside = left ? nums[lo] <= target && target < nums[mid] : nums[mid] < target && target <= nums[hi];
    const goLeft = left === inside;
    show(`${target} lies ${inside ? '' : 'not '}between ${nums[a]} and ${nums[b]}, so ${goLeft ? `hi = ${mid - 1}` : `lo = ${mid + 1}`}.`, mid, [a, b]);
    if (goLeft) hi = mid - 1;
    else lo = mid + 1;
  }
  return frames;
};

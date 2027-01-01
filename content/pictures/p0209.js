// Problem 209 on our own example: the shortest stretch with a sum of at least 8.
export default () => {
  const nums = [1, 4, 2, 6, 1, 3];
  const target = 8;
  let left = 0;
  let sum = 0;
  let best = Infinity;
  const frames = [];
  const show = (caption, right) => frames.push({ caption, rows: [{ items: nums, index: true, window: [left, right], pointers: right < left ? {} : { left, right } }] });
  show(`Find the shortest stretch with a sum of at least ${target}.`, -1);
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    if (sum < target) {
      show(`${nums[right]} enters. The sum is ${sum}, still below ${target}.`, right);
      continue;
    }
    show(`${nums[right]} enters. The sum is ${sum}, large enough.`, right);
    while (sum >= target) {
      const length = right - left + 1;
      best = Math.min(best, length);
      const out = nums[left];
      sum -= out;
      left++;
      show(`Note the length ${length}, then ${out} leaves. The sum is ${sum}, ${sum >= target ? 'still large enough' : 'too small'}. Shortest so far: ${best}.`, right);
    }
  }
  show(`The shortest stretch has ${best} numbers: 2 + 6.`, -1);
  return frames;
};

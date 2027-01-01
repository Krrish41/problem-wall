// Problem 1838 on our own example: 9, 3, 6, 5, 8 with k = 4.
export default () => {
  const input = [9, 3, 6, 5, 8];
  const k = 4;
  const nums = [...input].sort((a, b) => a - b);
  let left = 0;
  let sum = 0;
  let best = 0;
  const frames = [{ caption: `The input is ${input.join(', ')}, and k is ${k}. Sort first: cheap partners now stand side by side.`, rows: [{ label: 'sorted', items: nums }] }];
  const show = (caption, right) => frames.push({
    caption,
    rows: [{ label: 'sorted', items: nums, window: [left, right], pointers: left === right ? { 'left, right': left } : { left, right } }],
  });
  nums.forEach((x, right) => {
    sum += x;
    const cost = () => x * (right - left + 1) - sum;
    const text = () => `Raise all to ${x}: ${x} * ${right - left + 1} - ${sum} = ${cost()}`;
    while (cost() > k) {
      const gone = nums[left];
      show(`${text()}. That is more than ${k}, so ${gone} has to go.`, right);
      sum -= gone;
      left++;
    }
    best = Math.max(best, right - left + 1);
    show(`${text()}. Affordable. Largest group so far: ${best}.`, right);
  });
  frames.push({ caption: `At most ${best} numbers can become equal, for example 3, 5 and 6, all raised to 6.`, rows: [{ label: 'sorted', items: nums, marks: { 0: 'found', 1: 'found', 2: 'found' } }] });
  return frames;
};

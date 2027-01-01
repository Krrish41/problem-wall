// Problem 977 on our own example: the largest square is always at an end.
export default () => {
  const nums = [-6, -2, 1, 3, 5];
  const out = nums.map(() => '');
  let left = 0;
  let right = nums.length - 1;
  const frames = [];
  const show = (caption, at) => {
    const marks = {};
    nums.forEach((_, i) => { if (i < left || i > right) marks[i] = 'out'; });
    frames.push({
      caption,
      rows: [
        { label: 'numbers', items: nums, marks, pointers: left <= right ? { left, right } : {} },
        { label: 'squares, filled from the back', items: [...out], marks: at === undefined ? {} : { [at]: 'found' } },
      ],
    });
  };
  show('The largest square comes from one of the two ends.');
  for (let i = nums.length - 1; i >= 0; i--) {
    const [a, b] = [nums[left], nums[right]];
    const takeLeft = Math.abs(a) > Math.abs(b);
    const x = takeLeft ? a : b;
    out[i] = x * x;
    if (takeLeft) left++;
    else right--;
    show(a === b && left > right
      ? `Only ${x} is left. Its square ${x * x} goes to the front.`
      : `${x} is further from 0 than ${takeLeft ? b : a}. Write ${x * x} at place ${i}.`, i);
  }
  return frames;
};

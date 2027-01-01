// Problem 525 on our own example: as many ones as zeros.
export default () => {
  const nums = [1, 1, 0, 1, 0, 0, 1];
  const sums = nums.map(() => '');
  const first = new Map([[0, -1]]);
  let sum = 0;
  let best = 0;
  let range = [0, -1];
  const frames = [];
  const show = (caption, i, window = [0, -1]) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, index: true, window, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'running sum', items: [...sums], marks: i === undefined ? {} : { [i]: 'on', ...(window[1] >= 0 && window[0] > 0 ? { [window[0] - 1]: 'found' } : {}) } },
    ],
  });
  show('Count a 1 as +1 and a 0 as -1. Before the first number the sum is 0.');
  nums.forEach((x, i) => {
    sum += x ? 1 : -1;
    sums[i] = sum;
    if (!first.has(sum)) {
      first.set(sum, i);
      show(`The sum ${sum} is new. Remember place ${i} for it.`, i);
      return;
    }
    const start = first.get(sum);
    const length = i - start;
    if (length > best) { best = length; range = [start + 1, i]; }
    show(`The sum was ${sum} ${start < 0 ? 'at the very beginning' : `at place ${start}`} too. What lies between is balanced: length ${length}, best ${best}.`, i, [start + 1, i]);
  });
  show(`The longest balanced stretch has ${best} numbers.`, undefined, range);
  return frames;
};

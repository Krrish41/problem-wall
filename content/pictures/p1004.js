// Problem 1004 on our own example with k = 2.
export default () => {
  const nums = [1, 0, 1, 1, 0, 1, 0, 0, 1];
  const k = 2;
  let [left, zeros, best] = [0, 0, 0];
  let found = [0, 0];
  const frames = [];
  const show = (caption, right, marks = {}) => frames.push({
    caption,
    rows: [{ label: 'the window may hold 2 zeros', items: nums, index: true, pointers: right === undefined ? {} : { left, right }, window: right === undefined ? undefined : [left, right], marks }],
  });
  show('Look for the longest stretch with at most 2 zeros.');
  nums.forEach((v, right) => {
    if (v === 0) zeros++;
    const old = left;
    while (zeros > k) if (nums[left++] === 0) zeros--;
    const size = right - left + 1;
    if (size > best) {
      best = size;
      found = [left, right];
    }
    const count = `${zeros} ${zeros === 1 ? 'zero' : 'zeros'}`;
    show(left > old ? `A third zero comes in. Move left behind the first zero, to place ${left}. Length ${size}, the best stays ${best}.`
      : `${v} comes in: ${count}, length ${size}. ${size === best && found[1] === right ? 'That is the best so far.' : `The best stays ${best}.`}`, right, { [right]: 'on' });
  });
  show(`The longest stretch has ${best} places, from ${found[0]} to ${found[1]}.`, undefined, Object.fromEntries(nums.flatMap((_, i) => (i >= found[0] && i <= found[1] ? [[i, 'found']] : []))));
  return frames;
};

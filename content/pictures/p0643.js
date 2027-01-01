// Problem 643 on our own example: windows of three numbers.
export default () => {
  const nums = [2, 6, -1, 8, 3, 5];
  const k = 3;
  const frames = [];
  let sum = 0;
  let best;
  let from = 0;
  const show = (caption, to, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, index: true, window: [to - k + 1, to], marks },
      { label: 'sum and best sum', items: [sum, best] },
    ],
  });
  for (let i = 0; i < k; i++) sum += nums[i];
  best = sum;
  show(`Add up the first ${k} numbers: ${nums.slice(0, k).join(' + ').replace('+ -', '- ')} = ${sum}.`, k - 1);
  for (let i = k; i < nums.length; i++) {
    const old = sum;
    sum += nums[i] - nums[i - k];
    const better = sum > best;
    if (better) { best = sum; from = i - k + 1; }
    const out = nums[i - k];
    show(`${nums[i]} enters and ${out} leaves: ${old} + ${nums[i]} - ${out < 0 ? `(${out})` : out} = ${sum}. ${better ? 'That is the best so far.' : `The best stays ${best}.`}`, i, { [i]: 'on', [i - k]: 'out' });
  }
  show(`The largest sum is ${best}. Divide once: ${best} / ${k} is about ${(best / k).toFixed(2)}.`, from + k - 1, Object.fromEntries(Array.from({ length: k }, (_, i) => [from + i, 'found'])));
  return frames;
};

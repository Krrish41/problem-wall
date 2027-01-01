// Problem 152 on our own example: keep the largest and the smallest product.
export default () => {
  const nums = [2, -3, 1, -2, 0, 5];
  const highs = nums.map(() => '');
  const lows = nums.map(() => '');
  let [high, low, best] = [nums[0], nums[0], nums[0]];
  const frames = [];
  const show = (caption, i) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, marks: { [i]: 'on' } },
      { label: 'largest product that ends here', items: [...highs], marks: { [i]: high === best ? 'found' : 'on' } },
      { label: 'smallest product that ends here', items: [...lows], marks: { [i]: 'on' } },
    ],
  });
  highs[0] = lows[0] = nums[0];
  show(`Start with ${nums[0]} alone. It is the largest and the smallest product.`, 0);
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    const swap = x < 0;
    if (swap) [high, low] = [low, high];
    const from = high;
    high = Math.max(x, high * x);
    low = Math.min(x, low * x);
    best = Math.max(best, high);
    highs[i] = high;
    lows[i] = low;
    show(`${swap ? `${x} is negative: swap the two first. ` : ''}Largest: ${x} alone or ${from} · ${x < 0 ? `(${x})` : x} = ${from * x}, so ${high}. Best so far: ${best}.`, i);
  }
  return frames;
};

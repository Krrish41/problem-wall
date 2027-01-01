// Problem 198 on our own example: take or leave, house by house.
export default () => {
  const nums = [3, 8, 4, 1, 6, 2];
  const best = nums.map(() => '');
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'amount in each house', items: nums, index: true, marks: i < 0 ? {} : { [i]: 'on' } },
      { label: 'best total up to this house', items: [...best], marks },
    ],
  });
  show('For every house: leave it, or take it and leave the one before.', -1);
  let before = 0;
  let now = 0;
  nums.forEach((money, i) => {
    const next = Math.max(now, before + money);
    best[i] = next;
    const take = before + money > now;
    show(`Leave it: ${now}. Take it: ${before} + ${money} = ${before + money}. The better of the two is ${next}, so ${take ? 'take' : 'leave'} it.`, i,
      { ...(i > 0 && { [i - 1]: take ? '' : 'on' }), ...(i > 1 && { [i - 2]: take ? 'on' : '' }), [i]: 'found' });
    before = now;
    now = next;
  });
  show(`The last box holds the answer, ${now}.`, -1, { [nums.length - 1]: 'found' });
  return frames;
};

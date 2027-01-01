// Problem 217 on our own example: 9 comes twice.
export default () => {
  const nums = [5, 9, 2, 7, 9, 4];
  const seen = [];
  const frames = [];
  const show = (caption, marks = {}, found = -1) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, marks },
      { label: 'set of the numbers seen so far', items: seen.length ? [...seen] : [''], marks: found < 0 ? {} : { [found]: 'found' } },
    ],
  });
  show('Does any number come twice? The set starts empty.');
  for (let i = 0; i < nums.length; i++) {
    const at = seen.indexOf(nums[i]);
    if (at >= 0) {
      show(`${nums[i]} is in the set already. Return true, without a look at the ${nums[i + 1]}.`, { [i]: 'found', [i + 1]: 'out' }, at);
      break;
    }
    seen.push(nums[i]);
    show(`${nums[i]} is new. Add it to the set.`, { [i]: 'on' });
  }
  return frames;
};

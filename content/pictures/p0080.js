// Problem 80 on our own example: 2 comes three times and 7 four times.
export default () => {
  const nums = [2, 2, 2, 5, 7, 7, 7, 7, 9];
  let size = 0;
  const frames = [];
  const show = (caption, read, marks = {}) => frames.push({
    caption,
    rows: [{
      label: 'numbers', items: [...nums], index: true, marks,
      pointers: read === undefined ? { size } : read === size ? { 'size, read': size } : { size, read },
    }],
  });
  show('size is the next place to write. Each number may stay twice.', 0);
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (size < 2 || nums[size - 2] !== x) {
      const why = size < 2 ? `There are fewer than 2 numbers so far, so ${x} may stay.` : `Two places before size stands ${nums[size - 2]}, not ${x}.`;
      nums[size] = x;
      size++;
      show(`${why} Write ${x} at place ${size - 1}.`, i, { [size - 1]: 'found' });
    } else show(`Two places before size stands ${x} as well. It is there twice already, so skip it.`, i, { [size - 2]: 'on', [size - 1]: 'on' });
  }
  show(`${size} numbers are left: ${nums.slice(0, size).join(', ')}. What stands behind them doesn't matter.`, undefined, Object.fromEntries(nums.map((_, i) => [i, i < size ? 'found' : 'out'])));
  return frames;
};

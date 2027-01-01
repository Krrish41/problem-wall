// Problem 228 on our own example: the runs of a sorted array.
export default () => {
  const nums = [1, 2, 3, 6, 8, 9];
  const out = [];
  const frames = [];
  const show = (caption, start, i) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, index: true, window: [start, i], pointers: i < 0 ? {} : { i } },
      { label: 'answer', items: out.length ? [...out] : [''] },
    ],
  });
  show('In a run every number is exactly one larger than the one before.', 0, -1);
  for (let i = 0; i < nums.length; i++) {
    const start = i;
    show(`A run starts at ${nums[i]}.`, start, i);
    while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) {
      i++;
      show(`${nums[i]} is one larger than ${nums[i - 1]}: the run goes on.`, start, i);
    }
    const text = start === i ? String(nums[i]) : `${nums[start]}->${nums[i]}`;
    out.push(text);
    show(i + 1 < nums.length
      ? `The next number is ${nums[i + 1]}, not ${nums[i] + 1}: the run is over. Write ${text}.`
      : `There is no next number: the run is over. Write ${text}.`, start, i);
  }
  return frames;
};

// Problem 238 on our own example: 2, 5, 3, 4.
export default () => {
  const nums = [2, 5, 3, 4];
  const out = nums.map(() => '');
  const frames = [];
  const show = (caption, marks, outMarks, after) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, marks },
      { label: 'answer', items: [...out], marks: outMarks },
      { label: 'product from the right', items: [after] },
    ],
  });
  out[0] = 1;
  show('First pass: write the product of everything before each place. Before the first one there is nothing, so 1.', {}, { 0: 'found' }, '');
  for (let i = 1; i < nums.length; i++) {
    out[i] = out[i - 1] * nums[i - 1];
    show(`Before place ${i}: ${out[i - 1]} · ${nums[i - 1]} = ${out[i]}.`, { [i - 1]: 'on' }, { [i - 1]: 'on', [i]: 'found' }, '');
  }
  let after = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    const old = out[i];
    out[i] *= after;
    show(`Second pass, place ${i}: ${old} before it times ${after} after it is ${out[i]}.`, { [i]: 'on' }, { [i]: 'found' }, after);
    after *= nums[i];
  }
  show('Done. Every box is the product of all the other numbers.', {}, { 0: 'found', 1: 'found', 2: 'found', 3: 'found' }, after);
  return frames;
};

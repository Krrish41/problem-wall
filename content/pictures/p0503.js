// Problem 503 on our own example: 5, 3, 8, 1, 4 in a circle.
export default () => {
  const nums = [5, 3, 8, 1, 4];
  const n = nums.length;
  const out = nums.map(() => -1);
  const waiting = [];
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, index: true, marks: i === undefined ? {} : { [i % n]: 'on' } },
      { label: 'next larger one', items: [...out], marks },
      { label: 'stack: places that wait', items: waiting.length ? [...waiting] : [''] },
    ],
  });
  show('After the 4 it goes on with the 5. So walk through the array twice.');
  for (let i = 0; i < 2 * n; i++) {
    const x = nums[i % n];
    const gone = [];
    while (waiting.length && nums[waiting.at(-1)] < x) {
      const at = waiting.pop();
      out[at] = x;
      gone.push(at);
    }
    if (i < n) waiting.push(i);
    if (i >= n && !gone.length) continue;
    const found = Object.fromEntries(gone.map((p) => [p, 'found']));
    const end = i < n ? ` Then place ${i} waits.` : '';
    show(gone.length ? `${i >= n ? 'Second round: ' : ''}${x} is larger than ${gone.map((p) => nums[p]).join(' and ')}: the answer for place ${gone.join(' and ')}.${end}` : `${x} has nothing smaller to answer. Place ${i} waits.`, i, found);
  }
  show(`Place ${waiting.join(' and ')} still waits. No number is larger than ${nums[waiting[0]]}, so it keeps -1.`);
  return frames;
};

// Problem 15 on our own example: triples that add up to zero.
export default () => {
  const given = [3, -1, 1, -1, -2, 0];
  const nums = [...given].sort((a, b) => a - b);
  const out = [];
  const frames = [];
  const show = (caption, i, left, right, mark = 'on') => frames.push({
    caption,
    rows: [
      { label: 'sorted', items: nums, pointers: i === undefined ? {} : { i, left, right }, marks: i === undefined ? {} : { [i]: mark, [left]: mark, [right]: mark } },
      { label: 'triples found', items: out.length ? out.flatMap((t, n) => (n ? ['', ...t] : t)) : [''] },
    ],
  });
  show(`The input is ${given.join(', ')}. Sort it first.`);
  for (let i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) {
      show(`The next first number is ${nums[i]} again. Skip it, its triples are known.`);
      continue;
    }
    let left = i + 1;
    let right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      const text = `${nums[i]} + ${nums[left]} + ${nums[right]} = ${sum}`.replaceAll('+ -', '- ');
      if (sum < 0) {
        show(`${text}: too small, move left.`, i, left, right);
        left++;
      } else if (sum > 0) {
        show(`${text}: too large, move right.`, i, left, right);
        right--;
      } else {
        out.push([nums[i], nums[left], nums[right]]);
        show(`${text}: write it down and move left.`, i, left, right, 'found');
        left++;
        while (left < right && nums[left] === nums[left - 1]) left++;
      }
    }
  }
  show(`${out.length} triples add up to 0, and each was found once.`);
  return frames;
};

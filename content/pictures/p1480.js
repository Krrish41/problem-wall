// Problem 1480 on our own example: running sums in the array itself.
export default () => {
  const nums = [3, 1, 4, 2, 5];
  const frames = [];
  const show = (caption, marks) => frames.push({ caption, rows: [{ items: [...nums], index: true, marks }] });
  show('The first number is already its own running sum.', { 0: 'found' });
  for (let i = 1; i < nums.length; i++) {
    const own = nums[i];
    nums[i] += nums[i - 1];
    const marks = Object.fromEntries(Array.from({ length: i }, (_, j) => [j, 'found']));
    show(`Place ${i}: the sum before is ${nums[i - 1]}, plus ${own} makes ${nums[i]}.`, { ...marks, [i - 1]: 'on', [i]: 'found' });
  }
  return frames;
};

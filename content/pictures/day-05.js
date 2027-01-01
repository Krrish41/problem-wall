// Lesson 5, the worked example: questions about the sum of a range.
export default () => {
  const nums = [3, 1, 4, 1, 5];
  const p = [0];
  const frames = [];
  const show = (caption, numMarks = {}, sumMarks = {}) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, index: true, marks: numMarks },
      { label: 'p: sum of everything before this place', items: Array.from({ length: nums.length + 1 }, (_, i) => p[i] ?? ''), index: true, marks: sumMarks },
    ],
  });
  show('p[i] is the sum of the first i numbers. Before the first one it is 0.', {}, { 0: 'found' });
  nums.forEach((x, i) => {
    p.push(p[i] + x);
    show(`p[${i + 1}] = p[${i}] + ${x} = ${p[i + 1]}.`, { [i]: 'on' }, { [i]: 'on', [i + 1]: 'found' });
  });
  for (const [i, j] of [[1, 3], [2, 4]]) {
    const marks = Object.fromEntries(Array.from({ length: j - i + 1 }, (_, n) => [i + n, 'found']));
    show(`The sum from index ${i} to ${j}: p[${j + 1}] - p[${i}] = ${p[j + 1]} - ${p[i]} = ${p[j + 1] - p[i]}. No loop is needed.`, marks, { [i]: 'on', [j + 1]: 'on' });
  }
  return frames;
};

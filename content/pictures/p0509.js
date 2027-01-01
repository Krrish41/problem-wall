// Problem 509 for n = 6.
export default () => {
  const n = 6;
  const row = [0, 1];
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [{ label: 'the row, as far as it is known', items: [...row], index: true, pointers: { a: i, b: i + 1 }, marks }],
  });
  show(`Number ${n} is wanted. a is number 0 and b is number 1.`, 0);
  for (let i = 0; i < n; i++) {
    const [a, b] = [row[i], row[i + 1]];
    row.push(a + b);
    show(`${a} + ${b} = ${a + b}. Then a and b move on by one. a is number ${i + 1} now.`, i + 1, { [i + 2]: 'on' });
  }
  show(`After ${n} turns a is number ${n}, and that is ${row[n]}.`, n, { [n]: 'found' });
  return frames;
};

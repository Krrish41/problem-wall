// Problem 201 on our own example: from 18 to 23.
export default () => {
  const nums = [18, 19, 20, 21, 22, 23];
  const bits = (v) => [4, 3, 2, 1, 0].map((k) => v >> k & 1);
  const frames = [];
  const heads = Object.fromEntries(nums.map((_, r) => [`${r},0`, 'out']));
  const show = (caption, marks = {}, result = ['and', '', '', '', '', '']) => frames.push({
    caption,
    grid: { label: 'each number with its bits: 16, 8, 4, 2, 1', cells: [...nums.map((v) => [v, ...bits(v)]), result], marks: { ...heads, '6,0': 'out', ...marks } },
  });
  show('A bit of the result is 1 only if it is 1 in all six numbers.');
  show('In the last three columns there is a 0 somewhere. So the result has 0 there.', Object.fromEntries(nums.flatMap((v, r) => bits(v).flatMap((b, c) => (c > 1 && !b ? [[`${r},${c + 1}`, 'on']] : [])))), ['and', '', '', 0, 0, 0]);
  show('The ends are enough: compare 18 and 23. They are not equal.', { '0,0': 'on', '5,0': 'on' });
  let [a, b, cut] = [18, 23, 0];
  while (a !== b) {
    a >>= 1;
    b >>= 1;
    cut++;
    const gone = {};
    for (let c = 6 - cut; c <= 5; c++) gone[`0,${c}`] = gone[`5,${c}`] = 'out';
    const rest = Object.fromEntries(Array.from({ length: 5 - cut }, (_, c) => [[`0,${c + 1}`, a === b ? 'found' : 'on'], [`5,${c + 1}`, a === b ? 'found' : 'on']]).flat());
    show(`Cut off ${cut === 1 ? 'the last bit' : 'one more bit'}: ${a.toString(2)} and ${b.toString(2)}. ${a === b ? 'Now they are equal.' : 'Still different.'}`, { ...gone, ...rest });
  }
  show(`Put back ${cut} zeros: ${(a << cut).toString(2)} is ${a << cut}.`, Object.fromEntries([1, 2, 3, 4, 5].map((c) => [`6,${c}`, 'found'])), ['and', ...bits(a << cut)]);
  return frames;
};

// Problem 260 on our own example: 9 and 10 come only once.
export default () => {
  const nums = [5, 9, 6, 5, 10, 6];
  const bits = (v) => [3, 2, 1, 0].map((k) => v >> k & 1);
  const frames = [];
  const last = nums.length;
  const show = (caption, marks = {}, result = ['', '', '', '', '']) => frames.push({
    caption,
    grid: {
      label: 'each number with its bits: 8, 4, 2, 1',
      cells: [...nums.map((v) => [v, ...bits(v)]), result],
      marks,
    },
  });
  const both = nums.reduce((a, b) => a ^ b, 0);
  const column = (c, mark) => Object.fromEntries(nums.map((_, r) => [`${r},${c}`, mark]));
  const group = (one, mark) => Object.fromEntries(nums.flatMap((v, r) => ((v & 1) === one ? [[`${r},0`, mark], [`${r},4`, mark]] : [])));
  show('5 and 6 come twice, 9 and 10 once. The last row will hold the xor.');
  show(`The xor of all: 5 and 6 cancel out. 9 ^ 10 = ${both} is left, in bits 0011.`, { [`${last},0`]: 'found' }, [both, ...bits(both)]);
  show('The lowest 1 stands in the last column. There 9 and 10 differ.', { ...column(4, 'on'), [`${last},4`]: 'found' }, [both, ...bits(both)]);
  show('Group 1 has a 1 there: 5, 9, 5. The pair cancels out, and 9 is left.', { ...group(1, 'on') }, [9, ...bits(9)]);
  show('Group 0 has a 0 there: 6, 10, 6. Here 10 is left.', { ...group(0, 'on') }, [10, ...bits(10)]);
  show('The code needs only the first group: 3 ^ 9 = 10 gives the other one.', { '1,0': 'found', '4,0': 'found' }, [both, ...bits(both)]);
  return frames;
};

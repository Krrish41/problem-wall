// Problem 402 on our own example: remove three digits from 410352.
export default () => {
  const digits = [...'410352'];
  let k = 3;
  const stack = [];
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'number', items: digits, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'stack', items: stack.length ? [...stack] : [''], marks },
    ],
  });
  show(`Remove ${k} digits so that the rest is as small as possible.`);
  digits.forEach((d, i) => {
    const gone = [];
    while (k > 0 && stack.length && stack.at(-1) > d) {
      gone.push(stack.pop());
      k--;
    }
    stack.push(d);
    show(gone.length
      ? `${d} is smaller than ${gone.join(' and ')}: remove ${gone.length === 1 ? 'it' : 'them'}, then add ${d}. ${k} more may go.`
      : `${d}: no larger digit stands before it${k ? '' : ', or none may go any more'}. Add it.`, i, { [stack.length - 1]: 'found' });
  });
  const text = stack.join('');
  show(`All ${digits.length} digits are through, and ${text} is left.`);
  show(`Drop the zeros at the front: the answer is ${Number(text)}.`, undefined, Object.fromEntries(stack.map((_, i) => [i, text.slice(0, i + 1).replaceAll('0', '') ? 'found' : 'out'])));
  return frames;
};

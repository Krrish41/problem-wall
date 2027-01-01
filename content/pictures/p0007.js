// Problem 7 on our own example: -3807.
export default () => {
  let x = -3807;
  let out = 0;
  const frames = [];
  const digits = (n) => (n ? [...String(n)] : [0]);
  const show = (caption, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'x', items: digits(x), marks: x ? { [digits(x).length - 1]: 'on' } : {} },
      { label: 'out', items: digits(out), marks },
    ],
  });
  show('Take the last digit off x and put it at the end of out. out starts with 0.');
  while (x) {
    const digit = x % 10;
    const old = out;
    out = old * 10 + digit;
    x = Math.trunc(x / 10);
    show(`The last digit is ${digit || 0}. out = ${old} * 10 ${digit ? `- ${-digit}` : '+ 0'} = ${out}. ${x ? `${x} is left of x.` : 'Nothing is left of x.'}`, { [digits(out).length - 1]: 'found' });
  }
  show(`x is 0, so the result is ${out}.`);
  frames.push({
    caption: 'An int ends at 2147483647. So before each step check that out is at most 214748364, or * 10 goes too far.',
    rows: [
      { label: 'the largest int', items: [...'2147483647'] },
      { label: 'the largest out that may be multiplied', items: [...'214748364'], marks: Object.fromEntries([...'214748364'].map((_, i) => [i, 'found'])) },
    ],
  });
  return frames;
};

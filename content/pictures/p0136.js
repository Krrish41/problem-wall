// Problem 136 on our own example: two pairs and a 5.
export default () => {
  const nums = [6, 3, 5, 3, 6];
  const bits = (v) => [v >> 2 & 1, v >> 1 & 1, v & 1];
  let all = 0;
  const frames = [];
  const show = (caption, i, flipped = 0) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'the xor so far in bits: 4, 2, 1', items: bits(all), marks: Object.fromEntries(bits(flipped).flatMap((b, k) => (b ? [[k, 'on']] : []))) },
      { label: 'and as a number', items: [all] },
    ],
  });
  show('Start with 0. Each number turns over those bits that are 1 in it.');
  const seen = new Set();
  nums.forEach((x, i) => {
    const old = all;
    all ^= x;
    const again = seen.has(x) ? ` The second ${x} turns back what the first one did.` : '';
    seen.add(x);
    show(`${x} is ${bits(x).join('')}: ${old} ^ ${x} = ${all}.${again}`, i, x);
  });
  show('The two 6 and the two 3 have cancelled out. 5 is left.');
  frames.at(-1).rows[2].marks = { 0: 'found' };
  return frames;
};

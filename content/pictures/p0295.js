// Problem 295 on our own example: five numbers come in.
export default () => {
  const nums = [5, 2, 8, 9, 3];
  const small = [];
  const large = [];
  const frames = [];
  const show = (caption, i) => frames.push({
    caption,
    rows: [
      { label: 'the numbers that come in', items: nums, marks: Object.fromEntries(nums.map((_, k) => [k, k === i ? 'on' : k > (i ?? (frames.length ? 9 : -1)) ? 'out' : ''])) },
      { label: 'small half, its largest first', items: small.length ? [...small] : [''], marks: small.length && small.length >= large.length ? { 0: 'found' } : {} },
      { label: 'large half, its smallest first', items: large.length ? [...large] : [''], marks: large.length && small.length === large.length ? { 0: 'found' } : {} },
    ],
  });
  show('Cut the numbers into a small half and a large half. The median lies at the cut.');
  nums.forEach((x, i) => {
    small.push(x);
    small.sort((a, b) => b - a);
    const over = small.shift();
    large.push(over);
    large.sort((a, b) => a - b);
    let back;
    if (large.length > small.length) {
      back = large.shift();
      small.unshift(back);
    }
    const median = small.length > large.length ? `The median is ${small[0]}.` : `The median is (${small[0]} + ${large[0]}) / 2 = ${(small[0] + large[0]) / 2}.`;
    const way = i === 0 ? `${x} is the only number and stands in the small half.`
      : `${x} comes in. ${over === x ? `It is the largest of the small half and moves over` : `The largest of the small half, ${over}, moves over`}${back === undefined ? '' : back === over ? ` and comes back, because the large half has too many` : `. There are too many now, so ${back} comes back`}.`;
    show(`${way} ${median}`, i);
  });
  show('In order: 2, 3, 5, 8, 9. The middle one is 5.');
  return frames;
};

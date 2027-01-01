// Problem 300 on our own example: the smallest last number for every length.
export default () => {
  const nums = [4, 6, 2, 3, 7, 3, 5];
  const last = [];
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'smallest last number for length 1, 2, 3 ...', items: last.length ? [...last] : [''], marks },
    ],
  });
  show('For every length keep the smallest number that a rising subsequence of this length can end with.');
  nums.forEach((x, i) => {
    let at = last.findIndex((v) => v >= x);
    if (at < 0) at = last.length;
    const old = last[at];
    last[at] = x;
    show(old === undefined
      ? at ? `${x} is larger than all ends: a subsequence of length ${at + 1} ends here.` : `${x} alone is a subsequence of length 1.`
      : old === x ? `${x} stands there already. Nothing changes.`
        : `The first end that isn't smaller than ${x} is ${old}. Put ${x} there: length ${at + 1} now ends lower.`, i, { [at]: 'found' });
  });
  show(`${last.length} boxes are filled, so the longest rising subsequence has ${last.length} numbers, for example 2, 3, 7.`);
  return frames;
};

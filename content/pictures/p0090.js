// Problem 90 on our own example: 5, 3, 3.
export default () => {
  const nums = [3, 3, 5];
  const all = [];
  const frames = [];
  const show = (caption, chosen, skip) => frames.push({
    caption,
    rows: [
      { label: 'sorted', items: nums, index: true, marks: { ...Object.fromEntries(chosen.map((i) => [i, 'on'])), ...(skip === undefined ? {} : { [skip]: 'out' }) } },
      { label: 'subsets found, the empty one is the first', items: all.length ? all.map((s) => s.map((i) => nums[i]).join('')) : [''], marks: skip === undefined && all.length ? { [all.length - 1]: 'found' } : {} },
    ],
  });
  show('The input is 5, 3, 3. Sort it first, so that equal numbers stand side by side.', []);
  const choose = (from, chosen) => {
    all.push(chosen);
    const names = chosen.map((i) => nums[i]).join(', ');
    show(chosen.length ? `Write down ${names}.` : 'Write down the empty subset.', chosen);
    for (let i = from; i < nums.length; i++) {
      if (i > from && nums[i] === nums[i - 1]) {
        show(`The ${nums[i]} at place ${i} would stand where the other ${nums[i]} stood before. Skip it, or all its subsets come twice.`, chosen, i);
        continue;
      }
      choose(i + 1, [...chosen, i]);
    }
  };
  choose(0, []);
  show(`${all.length} different subsets. Without the skip there would be ${2 ** nums.length}, and some of them twice.`, []);
  return frames;
};

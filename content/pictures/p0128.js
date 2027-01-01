// Problem 128 on our own example: 6, 7, 8, 9 is the longest run.
export default () => {
  const nums = [12, 7, 30, 9, 8, 13, 6];
  const all = new Set(nums);
  let best = 0;
  const frames = [];
  const show = (caption, x, run = []) => frames.push({
    caption,
    rows: [
      { label: 'the numbers as a set', items: nums, marks: Object.fromEntries(nums.flatMap((v, i) => (run.includes(v) ? [[i, 'found']] : v === x ? [[i, 'on']] : []))) },
      { label: 'the run from here', items: run.length ? run : [''] },
    ],
  });
  show('A run is worth counting only from its smallest number.');
  for (const x of nums) {
    if (all.has(x - 1)) {
      show(`${x - 1} is there, so ${x} isn't the start of a run. Skip it.`, x);
      continue;
    }
    const run = [x];
    while (all.has(run.at(-1) + 1)) run.push(run.at(-1) + 1);
    const better = run.length > best;
    best = Math.max(best, run.length);
    show(`${x - 1} is missing, so a run starts at ${x}. ${run.length === 1 ? `${x + 1} is missing too: length 1.` : `It reaches ${run.at(-1)}: length ${run.length}.`} ${better ? `Best so far: ${best}.` : `The best stays ${best}.`}`, x, run);
  }
  show(`The longest run has ${best} numbers.`);
  return frames;
};

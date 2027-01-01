// Problem 53 on our own example: 3, -4, 5, -2, 4, -7, 2.
export default () => {
  const nums = [3, -4, 5, -2, 4, -7, 2];
  let here = nums[0];
  let best = nums[0];
  let from = 0;
  let found = [0, 0];
  const frames = [];
  const show = (caption, i, start) => frames.push({
    caption,
    rows: [{
      label: 'the numbers',
      items: nums,
      marks: Object.fromEntries(Array.from({ length: i - start + 1 }, (_, k) => [start + k, 'on'])),
    }, { label: 'best run ending here, best so far', items: [here, best] }],
  });
  show('The first number is the first run, and for now the best one.', 0, 0);
  for (let i = 1; i < nums.length; i++) {
    const on = here + nums[i];
    const again = nums[i] > on;
    if (again) from = i;
    here = again ? nums[i] : on;
    if (here > best) {
      best = here;
      found = [from, i];
    }
    show(again
      ? `${nums[i]} alone is more than ${on}, so a new run starts here.`
      : `The run goes on: ${here - nums[i]} and ${nums[i]} make ${here}.`, i, from);
  }
  frames.push({
    caption: `The largest sum is ${best}.`,
    rows: [{
      label: 'the numbers',
      items: nums,
      marks: Object.fromEntries(Array.from({ length: found[1] - found[0] + 1 }, (_, k) => [found[0] + k, 'found'])),
    }, { label: 'best run ending here, best so far', items: [here, best] }],
  });
  return frames;
};

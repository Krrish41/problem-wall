// Problem 55 on our own example: the last place is out of reach.
export default () => {
  const nums = [1, 3, 0, 2, 0, 0, 5];
  const frames = [];
  let furthest = 0;
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [{ label: 'how far you can jump from each place', items: nums, index: true, pointers: i === undefined ? { furthest } : { i, furthest }, window: [0, furthest], marks }],
  });
  show('At the start only place 0 is in reach.');
  for (let i = 0; i < nums.length; i++) {
    if (i > furthest) {
      show(`Place ${i} is beyond ${furthest}. Nobody gets here, so the answer is false.`, i, { [i]: 'out' });
      return frames;
    }
    const to = i + nums[i];
    const before = furthest;
    furthest = Math.max(furthest, to);
    show(`From place ${i} you get to ${i} + ${nums[i]} = ${to}. ${to > before ? `New furthest place: ${to}.` : `The furthest place stays ${furthest}.`}`, i, { [i]: 'on', ...(to > before ? { [to]: 'found' } : {}) });
  }
  return frames;
};

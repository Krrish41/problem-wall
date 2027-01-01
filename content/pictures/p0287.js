// Problem 287 on our own example: 3, 5, 4, 2, 1, 2 read as arrows.
export default () => {
  const nums = [3, 5, 4, 2, 1, 2];
  const places = [[0, 0.8], [3.6, 0.8], [1.9, 0.8], [0.95, 0.8], [2.75, 0], [2.75, 1.6]];
  const frames = [];
  const show = (caption, at, mark = 'on') => frames.push({
    caption,
    tree: {
      arrows: true,
      nodes: places.map(([x, y], i) => {
        const here = Object.entries(at).filter(([, p]) => p === i).map(([name]) => name);
        return { id: i, x: x * 1.5, y, text: String(i), under: here.join(', '), mark: here.length ? mark : '' };
      }),
      edges: nums.map((to, from) => [from, to]),
    },
    rows: [{ label: 'array', items: nums, index: true }],
  });
  show('An arrow goes from every index to the value that stands there. Two arrows lead to 2.', {});
  let slow = 0;
  let fast = 0;
  show('slow and fast start at index 0.', { slow, fast });
  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
    show(slow === fast ? `slow and fast meet at ${slow}, somewhere in the loop.` : `slow takes one arrow to ${slow}, fast takes two to ${fast}.`, { slow, fast });
  } while (slow !== fast);
  let other = 0;
  show('Now a new pointer starts at 0. From here on both take one arrow at a time.', { other, slow });
  while (other !== slow) {
    other = nums[other];
    slow = nums[slow];
    show(other === slow ? `They meet at ${slow}, the entrance of the loop. So ${slow} is the repeated value.` : `other goes to ${other}, slow goes to ${slow}.`, { other, slow }, other === slow ? 'found' : 'on');
  }
  return frames;
};

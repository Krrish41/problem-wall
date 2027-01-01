// Problem 141 on our own example: the last node points back to the third one.
export default () => {
  const values = [5, 1, 8, 6, 2, 9];
  const back = 2;
  const next = (i) => (i + 1 < values.length ? i + 1 : back);
  const frames = [];
  let slow = 0;
  let fast = 0;
  const show = (caption, marks = {}) => frames.push({ caption, rows: [{ items: values, links: true, back, pointers: { slow, fast }, marks }] });
  show('Both start at the head. They stand on the same node, but nobody has moved, so this says nothing.');
  do {
    slow = next(slow);
    fast = next(next(fast));
    show(slow === fast
      ? `slow goes to ${values[slow]}, and fast lands there as well. They met: the list has a cycle.`
      : `slow goes to ${values[slow]}, fast to ${values[fast]}. Different nodes, so go on.`, slow === fast ? { [slow]: 'found' } : {});
  } while (slow !== fast);
  return frames;
};

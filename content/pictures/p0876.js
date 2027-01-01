// Problem 876 on our own example: six nodes, so there are two middles.
export default () => {
  const values = [4, 8, 1, 9, 5, 2];
  const frames = [];
  let slow = 0;
  let fast = 0;
  const show = (caption, marks = {}) => frames.push({ caption, rows: [{ items: values, links: true, pointers: { slow, fast }, marks }] });
  show('Both pointers start at the head.');
  while (fast < values.length && fast + 1 < values.length) {
    slow += 1;
    fast += 2;
    show(fast < values.length
      ? `slow goes one node to ${values[slow]}, fast goes two to ${values[fast]}.`
      : `slow goes to ${values[slow]}. fast runs past the last node, so it is null.`);
  }
  show(`The loop ends. slow stands on ${values[slow]}, the second of the two middles.`, { [slow]: 'found' });
  return frames;
};

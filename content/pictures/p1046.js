// Problem 1046 on our own example: 5, 9, 3, 8, 4.
export default () => {
  let stones = [5, 9, 3, 8, 4].sort((a, b) => b - a);
  const frames = [];
  const show = (caption, marks = {}) => frames.push({ caption, rows: [{ label: 'the stones in the heap, the heaviest first', items: stones.length ? [...stones] : [''], marks }] });
  show('The heap always gives the heaviest stone. (Inside it isn\'t sorted like this, but it gives the stones in this order.)');
  while (stones.length > 1) {
    const [a, b] = stones;
    show(`Take out ${a} and ${b}.`, { 0: 'on', 1: 'on' });
    stones = stones.slice(2);
    if (a > b) {
      stones.push(a - b);
      stones.sort((x, y) => y - x);
      show(`${a} - ${b} = ${a - b} goes back into the heap.`, { [stones.indexOf(a - b)]: 'found' });
    } else show('They are equal, so both are gone.');
  }
  show(stones.length ? `One stone is left. It weighs ${stones[0]}.` : 'No stone is left: 0.', { 0: 'found' });
  return frames;
};

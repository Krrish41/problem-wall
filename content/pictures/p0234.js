// Problem 234 on our own example: 2, 7, 5, 7, 2.
export default () => {
  const values = [2, 7, 5, 7, 2];
  const frames = [];
  let slow = 0;
  let fast = 0;
  const one = (caption, pointers, marks = {}) => frames.push({ caption, rows: [{ items: values, links: true, pointers, marks }] });
  one('First find the middle with two speeds.', { slow, fast });
  while (fast < values.length && fast + 1 < values.length) {
    slow++;
    fast += 2;
    one(`slow goes to ${values[slow]}, fast goes ${fast < values.length ? 'two nodes on' : 'past the end'}.`, { slow, fast });
  }
  const middle = slow;
  const back = values.slice(middle).reverse();
  const two = (caption, i, mark) => frames.push({
    caption,
    rows: [
      { label: 'first half', items: values.slice(0, middle + 1), links: true, pointers: i === undefined ? {} : { head: i }, marks: i === undefined ? {} : { [i]: mark } },
      { label: 'second half, turned round', items: back, links: true, pointers: i === undefined ? {} : { back: i }, marks: i === undefined ? {} : { [i]: mark } },
    ],
  });
  two(`The middle is ${values[middle]}. Turn everything from there on round.`);
  for (let i = 0; i < back.length; i++) {
    two(`Compare ${values[i]} with ${back[i]}: ${values[i] === back[i] ? 'equal.' : 'different. The answer is false.'}`, i, values[i] === back[i] ? 'found' : 'on');
    if (values[i] !== back[i]) return frames;
  }
  two('The turned half is through and every pair was equal. The answer is true.');
  return frames;
};

// Problem 380 on our own example: remove from the middle without a gap.
export default () => {
  const values = [];
  const frames = [];
  const show = (caption, marks = {}, cells = values) => {
    const keys = [...cells].filter((v) => v !== '').sort((a, b) => a - b);
    frames.push({
      caption,
      rows: [
        { label: 'the list of values', items: cells.length ? [...cells] : [''], index: cells.length > 0, marks },
        { label: 'the map: value → place', items: keys.length ? keys.map((v) => `${v}→${cells.indexOf(v)}`) : [''] },
      ],
    });
  };
  show('The list gives a random element, the map finds the place of a value.');
  for (const x of [6, 3, 8, 5]) {
    values.push(x);
    if (x === 6) show('insert(6): add it at the end, and write its place 0 into the map.', { 0: 'found' });
  }
  show('insert(3), insert(8) and insert(5) go the same way.', { 1: 'found', 2: 'found', 3: 'found' });
  show('remove(3): the map says place 1. A gap would be bad, and moving all others up is slow.', { 1: 'on' });
  values[1] = 5;
  values.pop();
  show('So the last element, 5, takes place 1, and the last place is dropped. The map gets 5→1.', { 1: 'found' });
  values.pop();
  show('remove(8): it is the last one itself. Drop it, and nothing has to move.');
  show('getRandom(): a random place, 0 or 1. Both elements have the same chance.', { 0: 'on', 1: 'on' });
  return frames;
};

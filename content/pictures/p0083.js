// Problem 83 on our own example: 3, 3, 3, 5, 8, 8.
export default () => {
  const list = [3, 3, 3, 5, 8, 8];
  let at = 0;
  const frames = [];
  const show = (caption, marks = {}) => frames.push({ caption, rows: [{ label: 'the list', items: [...list], links: true, pointers: { node: at }, marks }] });
  show('The list is sorted, so copies stand directly behind each other.');
  while (at + 1 < list.length) {
    if (list[at + 1] === list[at]) {
      show(`The next node is ${list[at]} as well. Skip it.`, { [at + 1]: 'out' });
      list.splice(at + 1, 1);
    } else {
      at++;
      show(`The next value, ${list[at]}, is different. Move on.`, { [at]: 'on' });
    }
  }
  show(`There is no next node. The list is ${list.join(', ')}.`, Object.fromEntries(list.map((_, i) => [i, 'found'])));
  return frames;
};

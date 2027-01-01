// The worked example of day 18: 499 + 1 in a linked list.
export default () => {
  const frames = [];
  const show = (caption, items, marks = {}, pointers = {}) => frames.push({ caption, rows: [{ label: 'the list', items, links: true, marks, pointers }] });
  show('The list holds the number 499. Add 1. But the last digit can\'t be reached from behind.', [4, 9, 9]);
  show('Turn the list round. Now the last digit is the first node.', [9, 9, 4], {}, { node: 0 });
  show('9 + 1 = 10: write 0 and carry 1 to the next node.', [0, 9, 4], { 0: 'found' }, { node: 1 });
  show('9 + 1 = 10 again: write 0 and carry 1.', [0, 0, 4], { 0: 'found', 1: 'found' }, { node: 2 });
  show('4 + 1 = 5. Nothing is carried any more, so stop.', [0, 0, 5], { 0: 'found', 1: 'found', 2: 'found' }, { node: 2 });
  show('Turn the list round again: 500.', [5, 0, 0], { 0: 'found', 1: 'found', 2: 'found' });
  return frames;
};

// Problem 19 on our own example: remove the second node from the end.
export default () => {
  const list = ['D', 7, 3, 9, 4, 6];
  const n = 2;
  const frames = [];
  let slow = 0;
  let fast = 0;
  const show = (caption, items = list, pointers = { slow, fast }, marks = {}) => frames.push({ caption, rows: [{ items, links: true, pointers, marks }] });
  show(`Remove node number ${n} from the end. D is the helper node before the head.`);
  for (let i = 0; i <= n; i++) {
    fast++;
    show(`fast goes ahead: step ${i + 1} of ${n + 1}.`);
  }
  while (fast < list.length) {
    slow++;
    fast++;
    show(fast < list.length ? 'Both go one node on. The distance stays the same.' : 'Both go on once more. fast is past the end, so stop.');
  }
  show(`slow stands before ${list[slow + 1]}, the node to remove.`, list, { slow }, { [slow + 1]: 'on' });
  const left = list.filter((_, i) => i !== slow + 1);
  show(`Let ${list[slow]} point to ${list[slow + 2]}. ${list[slow + 1]} is out of the list.`, left, {}, { [slow]: 'found', [slow + 1]: 'found' });
  return frames;
};

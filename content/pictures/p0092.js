// Problem 92 on our own example: turn round places 2 to 5.
export default () => {
  let list = [6, 1, 9, 4, 7, 3];
  const [left, right] = [2, 5];
  const frames = [];
  const at = (v) => list.indexOf(v);
  const show = (caption, marks = {}) => frames.push({
    caption,
    rows: [{ label: 'the list', items: [...list], links: true, pointers: { before: at(6), first: at(1) }, window: [left - 1, right - 1], marks }],
  });
  show('Turn round the places 2 to 5. "before" stands in front of the part, "first" is its first node.');
  for (let i = left; i < right; i++) {
    const from = at(1) + 1;
    const next = list[from];
    const front = list[left - 1];
    list = [...list.slice(0, from), ...list.slice(from + 1)];
    list.splice(left - 1, 0, next);
    show(`Take ${next} from behind 1 and put it directly after 6. It now points to ${front}.`, { [left - 1]: 'found' });
  }
  show(`After ${right - left} moves the part is turned round. 1 is its last node and points to the rest.`, { 1: 'found', 2: 'found', 3: 'found', 4: 'found' });
  return frames;
};

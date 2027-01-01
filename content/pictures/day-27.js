// The worked example of day 27: three sorted lists become one.
export default () => {
  const lists = [[3, 8, 15], [1, 9], [4, 5, 12]];
  const names = ['list A', 'list B', 'list C'];
  const at = [0, 0, 0];
  let heap = lists.map((list, i) => [list[0], i]).sort((a, b) => a[0] - b[0]);
  const out = [];
  const frames = [];
  const show = (caption, from) => frames.push({
    caption,
    rows: [
      ...lists.map((list, i) => ({
        label: names[i], items: list,
        marks: Object.fromEntries(list.map((_, k) => [k, k < at[i] ? 'out' : k === at[i] ? 'on' : ''])),
      })),
      { label: 'heap, the smallest first', items: heap.length ? heap.map(([v]) => v) : [''], marks: heap.length ? Object.fromEntries(heap.map((_, k) => [k, 'on'])) : {} },
      { label: 'result', items: out.length ? [...out] : [''], marks: from === undefined ? {} : { [out.length - 1]: 'found' } },
    ],
  });
  show('Only the first number of a list can be next. So these three go into the heap.');
  while (heap.length) {
    const [v, i] = heap.shift();
    out.push(v);
    at[i]++;
    const next = lists[i][at[i]];
    if (next !== undefined) heap = [...heap, [next, i]].sort((a, b) => a[0] - b[0]);
    const end = next !== undefined ? `From ${names[i]} the ${next} goes in.` : `${names[i][0].toUpperCase()}${names[i].slice(1)} is finished.`;
    show(`${v} comes out. ${end}`, i);
  }
  show('All 8 numbers are in order. The heap never held more than 3.');
  return frames;
};

// Problem 23 on our own example: three sorted linked lists.
export default () => {
  const lists = [[2, 7], [1, 3, 9], [5]];
  const at = [0, 0, 0];
  const out = [];
  const frames = [];
  const fronts = () => lists.map((list, i) => list[at[i]]).filter((v) => v !== undefined).sort((a, b) => a - b);
  const show = (caption, fresh) => frames.push({
    caption,
    rows: [
      ...lists.map((list, i) => ({ label: `list ${i}`, items: list, links: true, marks: Object.fromEntries(list.map((_, k) => [k, k < at[i] ? 'out' : k === at[i] ? 'on' : ''])) })),
      { label: 'result', items: out.length ? [...out] : [''], links: out.length > 0, marks: fresh ? { [out.length - 1]: 'found' } : {} },
    ],
  });
  show('The heap holds the first node of every list: 1, 2, 5.');
  while (fronts().length) {
    const v = fronts()[0];
    const i = lists.findIndex((list, k) => list[at[k]] === v);
    at[i]++;
    out.push(v);
    const next = lists[i][at[i]];
    const rest = fronts();
    show(`Take out ${v}. ${next === undefined ? `List ${i} is finished.` : `Its next node ${next} goes in.`} ${rest.length ? `In the heap: ${rest.join(', ')}.` : 'The heap is empty.'}`, true);
  }
  show('All six nodes hang in one sorted list.');
  return frames;
};

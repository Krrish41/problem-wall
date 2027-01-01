// Problem 206 on our own example: four nodes.
export default () => {
  const values = [3, 8, 5, 1];
  const frames = [];
  const done = [];
  const show = (caption, rest, pointers = {}) => frames.push({
    caption,
    rows: [
      { label: 'turned round', items: done.length ? [...done] : [''], links: true, pointers: done.length ? { previous: 0 } : {}, marks: done.length ? { 0: 'found' } : {} },
      { label: 'still to do', items: rest.length ? rest : [''], links: true, pointers },
    ],
  });
  show('Nothing is turned round yet, so previous is null.', values, { head: 0 });
  values.forEach((v, i) => {
    const rest = values.slice(i);
    show(rest.length > 1 ? `Save ${rest[1]} as next, or the rest gets lost.` : 'Behind the last node there is nothing: next is null.', rest, rest.length > 1 ? { head: 0, next: 1 } : { head: 0 });
    done.unshift(v);
    show(`${v} now points to ${done[1] ?? 'null'}. previous moves to ${v}, head moves on.`, rest.slice(1), rest.length > 1 ? { head: 0 } : {});
  });
  show(`head is null, so we are done. The new first node is previous, ${done[0]}.`, []);
  return frames;
};

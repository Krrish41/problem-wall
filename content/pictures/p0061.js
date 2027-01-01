// Problem 61 on our own example: five nodes, turned 8 times.
export default () => {
  const values = [6, 3, 8, 1, 5];
  const k = 8;
  const n = values.length;
  const frames = [];
  const show = (caption, pointers = {}, more = {}) => frames.push({ caption, rows: [{ items: values, links: true, back: -1, pointers, ...more }] });
  show(`Move the last node to the front, ${k} times.`, { head: 0 });
  show(`Walk to the tail and count: ${n} nodes. After ${n} turns the list looks as before.`, { tail: n - 1 });
  const left = k % n;
  show(`So only ${k} % ${n} = ${left} turns matter: the last ${left} nodes move to the front.`, { tail: n - 1 }, { window: [n - left, n - 1] });
  show('Let the tail point to the head. The list is now a ring.', { tail: n - 1 }, { back: 0 });
  const cut = n - left;
  for (let i = 1; i <= cut; i++) {
    show(i === 1 ? `The new tail is node ${n} - ${left} = ${cut}. Start on node 1.` : i < cut ? `Go on to node ${i}.` : `Node ${i} is the new tail, and ${values[i]} behind it is the new head.`,
      { cut: i - 1 }, { back: 0, marks: i === cut ? { [i - 1]: 'on', [i]: 'found' } : {} });
  }
  const turned = [...values.slice(cut), ...values.slice(0, cut)];
  frames.push({ caption: `Cut the ring there. The list is ${turned.join(', ')}.`, rows: [{ items: turned, links: true, back: -1, pointers: { head: 0 }, marks: { 0: 'found' } }] });
  return frames;
};

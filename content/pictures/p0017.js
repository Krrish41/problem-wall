// Problem 17 on our own example: the digits 38.
export default () => {
  const first = [...'def'];
  const second = [...'tuv'];
  const nodes = [{ id: 'root', x: 4, y: 0 }];
  const edges = [];
  first.forEach((a, i) => {
    nodes.push({ id: a, x: 1 + i * 3, y: 1 });
    edges.push(['root', a]);
    second.forEach((b, k) => {
      nodes.push({ id: a + b, x: i * 3 + k, y: 2 });
      edges.push([a, a + b]);
    });
  });
  const seen = new Set(['root']);
  const frames = [];
  const show = (caption, marks = {}) => frames.push({
    caption,
    tree: {
      nodes: nodes.map((n) => ({ ...n, text: n.id === 'root' || !seen.has(n.id) ? '' : n.id, mark: marks[n.id] ?? (seen.has(n.id) ? '' : 'out') })),
      edges: edges.filter((e) => seen.has(e[1])).map((e) => e.map((id) => nodes.findIndex((n) => n.id === id))),
    },
  });
  show('38: the key 3 has d, e, f and the key 8 has t, u, v. Start with an empty text.', { root: 'on' });
  first.forEach((a, i) => {
    seen.add(a);
    show(i ? `Remove the last letter and take ${a} for the 3.` : `Take ${a} for the 3.`, { [a]: 'on' });
    if (i === 0) {
      second.forEach((b, k) => {
        seen.add(a + b);
        show(k ? `Remove ${second[k - 1]} and take ${b}: the next text is ${a + b}.` : `Take ${b} for the 8. The text is as long as the digits: store ${a + b}.`, { [a + b]: 'found' });
      });
    } else {
      second.forEach((b) => seen.add(a + b));
      show(`Again all letters of the 8: ${second.map((b) => a + b).join(', ')}.`, Object.fromEntries(second.map((b) => [a + b, 'found'])));
    }
  });
  show('3 times 3 letters make 9 texts.', Object.fromEntries(first.flatMap((a) => second.map((b) => [a + b, 'found']))));
  return frames;
};

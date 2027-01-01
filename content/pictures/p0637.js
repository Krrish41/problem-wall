// Problem 637 on our own example: three levels.
export default () => {
  const nodes = [
    { text: '5', x: 2, y: 0, kids: [1, 2] },
    { text: '4', x: 1, y: 1, kids: [3, 4] },
    { text: '9', x: 3, y: 1, kids: [5] },
    { text: '1', x: 0.5, y: 2, kids: [] },
    { text: '6', x: 1.5, y: 2, kids: [] },
    { text: '8', x: 3.5, y: 2, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const out = [];
  const frames = [];
  const show = (caption, level, queue) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, mark: level.includes(i) ? 'on' : '' })) },
    rows: [
      { label: 'queue, the front on the left', items: queue.length ? queue.map((i) => nodes[i].text) : [''] },
      { label: 'averages', items: out.length ? [...out] : [''], marks: level.length ? { [out.length - 1]: 'found' } : {} },
    ],
  });
  let level = [0];
  show('One average per level. The queue starts with the root.', [], level);
  while (level.length) {
    const values = level.map((i) => Number(nodes[i].text));
    const next = level.flatMap((i) => nodes[i].kids);
    const sum = values.reduce((a, b) => a + b);
    out.push(sum / values.length);
    show(values.length === 1 ? `This level has only ${values[0]}, so the average is ${values[0]}.` : `${values.join(' + ')} = ${sum}, divided by ${values.length} is ${out.at(-1)}. ${next.length ? 'The queue now holds the next level.' : 'There are no more children.'}`, level, next);
    level = next;
  }
  show('The queue is empty. Every level has its average.', [], []);
  return frames;
};

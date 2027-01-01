// Problem 199 on our own example: the left half is the deeper one.
export default () => {
  const nodes = [
    { text: '6', x: 2, y: 0, kids: [1, 2] },
    { text: '2', x: 1, y: 1, kids: [3, 4] },
    { text: '9', x: 3, y: 1, kids: [] },
    { text: '4', x: 0.4, y: 2, kids: [] },
    { text: '5', x: 1.6, y: 2, kids: [5] },
    { text: '7', x: 1.1, y: 3, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const seen = [];
  const frames = [];
  const show = (caption, level = [], queue = level) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, mark: seen.includes(i) ? 'found' : level.includes(i) ? 'on' : '' })) },
    rows: [
      { label: 'queue, the front on the left', items: queue.length ? queue.map((i) => nodes[i].text) : [''] },
      { label: 'seen from the right', items: seen.length ? seen.map((i) => nodes[i].text) : [''] },
    ],
  });
  let level = [0];
  show('Walk through the tree level by level. The queue starts with the root.', level);
  while (level.length) {
    const last = level.at(-1);
    const next = level.flatMap((i) => nodes[i].kids);
    const names = level.map((i) => nodes[i].text);
    seen.push(last);
    show(`${names.length === 1 ? `This level has only ${names[0]}, so you see it.` : `This level is ${names.slice(0, -1).join(', ')} and ${names.at(-1)}. The last one is ${names.at(-1)}, and you see it.`} ${next.length ? `The next level goes into the queue: ${next.map((i) => nodes[i].text).join(', ')}.` : 'There are no children.'}`, level, next);
    level = next;
  }
  show(`The queue is empty. You see ${seen.map((i) => nodes[i].text).join(', ')}.`);
  return frames;
};

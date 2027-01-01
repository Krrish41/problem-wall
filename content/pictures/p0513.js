// Problem 513 on our own example: rows read from right to left.
export default () => {
  const nodes = [
    { text: '4', x: 1.6, y: 0, right: 2, left: 1 },
    { text: '2', x: 0.5, y: 1, left: 3 },
    { text: '7', x: 2.7, y: 1, right: 5, left: 4 },
    { text: '1', x: 0, y: 2 },
    { text: '5', x: 2.2, y: 2, left: 6 },
    { text: '9', x: 3.3, y: 2, left: 7 },
    { text: '3', x: 1.7, y: 3 },
    { text: '8', x: 2.9, y: 3 },
  ];
  const edges = nodes.flatMap((n, i) => [n.left, n.right].filter((c) => c !== undefined).map((c) => [i, c]));
  const queue = [0];
  const done = [];
  const frames = [];
  const show = (caption, at, mark = 'on') => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, mark: i === at ? mark : done.includes(i) ? 'out' : '' })) },
    rows: [{ label: 'queue', items: queue.length ? queue.map((i) => nodes[i].text) : [''] }],
  });
  show('Put the root into the queue.');
  let at = 0;
  while (queue.length) {
    at = queue.shift();
    const { right, left, text } = nodes[at];
    const children = [right, left].filter((c) => c !== undefined);
    queue.push(...children);
    const names = children.map((c) => nodes[c].text);
    show(`Take out ${text}. ${names.length === 2 ? `Add its right child ${names[0]}, then its left child ${names[1]}.` : names.length ? `Add its only child ${names[0]}.` : 'It has no children.'}`, at);
    done.push(at);
  }
  show(`The queue is empty. The last one out was ${nodes[at].text}: leftmost in the lowest row.`, at, 'found');
  return frames;
};

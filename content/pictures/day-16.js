// The worked example of day 16: the subtree with the largest sum.
export default () => {
  const nodes = [
    { text: '-1', x: 2.2, y: 0, kids: [1, 2] },
    { text: '2', x: 1.1, y: 1, kids: [3, 4] },
    { text: '3', x: 3.3, y: 1, kids: [5] },
    { text: '4', x: 0.5, y: 2, kids: [] },
    { text: '-6', x: 1.7, y: 2, kids: [] },
    { text: '5', x: 3.9, y: 2, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const sum = {};
  let best;
  const frames = [];
  const show = (caption, at, marked = []) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, under: sum[i] === undefined ? '' : `sum ${sum[i]}`, mark: marked.includes(i) ? 'found' : i === at ? 'on' : '' })) },
    rows: [{ label: 'best', items: [best ?? ''] }],
  });
  show('Each node returns the sum of its subtree. The best sum is collected on the side.');
  const walk = (i) => {
    const sides = nodes[i].kids.map(walk);
    sum[i] = sides.reduce((a, b) => a + b, Number(nodes[i].text));
    const better = best === undefined || sum[i] > best;
    if (better) best = sum[i];
    const plus = sides.map((s) => (s < 0 ? `- ${-s}` : `+ ${s}`)).join(' ');
    show(`${sides.length ? `${nodes[i].text} ${plus} = ${sum[i]}` : `The leaf ${nodes[i].text} returns ${sum[i]}`}. ${better ? `Best so far: ${best}.` : `The best stays ${best}.`}`, i);
    return sum[i];
  };
  walk(0);
  show(`The root returns ${sum[0]}, but the answer is the best one: ${best}, the subtree at 3.`, undefined, [2, 5]);
  return frames;
};

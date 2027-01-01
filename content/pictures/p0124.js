// Problem 124 on our own example: the best way goes 6, 4, 7.
export default () => {
  const nodes = [
    { text: '2', x: 2, y: 0, kids: [1, 2] },
    { text: '4', x: 1.1, y: 1, kids: [3, 4] },
    { text: '-5', x: 3, y: 1, kids: [null, 5] },
    { text: '6', x: 0.5, y: 2, kids: [] },
    { text: '7', x: 1.7, y: 2, kids: [] },
    { text: '3', x: 3.5, y: 2, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.filter((c) => c !== null).map((c) => [i, c]));
  const down = {};
  let best = -Infinity;
  const frames = [];
  const show = (caption, at, way = []) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, under: down[i] === undefined ? '' : `down ${down[i]}`, mark: way.includes(i) ? 'found' : i === at ? 'on' : '' })) },
    rows: [{ label: 'best', items: [best === -Infinity ? '' : best] }],
  });
  show('Each node returns the best sum downwards. With both sides together it updates the best.');
  const walk = (i) => {
    if (i === null || i === undefined) return 0;
    const raw = nodes[i].kids.map(walk);
    const [left, right] = [Math.max(0, raw[0] ?? 0), Math.max(0, raw[1] ?? 0)];
    const value = Number(nodes[i].text);
    const sum = value + left + right;
    best = Math.max(best, sum);
    down[i] = value + Math.max(left, right);
    const cut = raw.some((x) => x < 0) ? ' A side below 0 counts as 0.' : '';
    show(nodes[i].kids.length ? `${value} + ${left} + ${right} = ${sum}. Best so far: ${best}.${cut} The parent gets ${value} + ${Math.max(left, right)} = ${down[i]}.`
      : `The leaf ${value} returns ${value}. Best so far: ${best}.`, i);
    return down[i];
  };
  walk(0);
  show(`The best way is 6, 4, 7 with the sum ${best}. It doesn't go through the root.`, undefined, [3, 1, 4]);
  return frames;
};

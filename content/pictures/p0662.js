// Problem 662 on our own example: the lowest level has only two nodes, but a width of 5.
export default () => {
  const nodes = [
    { text: '4', x: 2.5, y: 0, kids: [1, 2], side: [0, 1] },
    { text: '1', x: 1.1, y: 1, kids: [3], side: [1] },
    { text: '7', x: 3.9, y: 1, kids: [4], side: [1] },
    { text: '3', x: 1.8, y: 2, kids: [5], side: [0] },
    { text: '9', x: 4.6, y: 2, kids: [6], side: [0] },
    { text: '6', x: 1.3, y: 3, kids: [], side: [] },
    { text: '2', x: 4.1, y: 3, kids: [], side: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const place = { 0: 0 };
  let best = 0;
  const frames = [];
  const show = (caption, level, width) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, under: place[i] === undefined ? '' : `place ${place[i]}`, mark: level.includes(i) ? 'on' : '' })) },
    rows: width ? [{ label: 'this level from its first to its last node', items: Array.from({ length: width }, (_, p) => nodes[level.find((i) => place[i] - place[level[0]] === p)]?.text ?? ''), marks: { 0: 'found', [width - 1]: 'found' } }] : [],
  });
  show('Give every node a place. The children of place i stand at 2 * i and 2 * i + 1.', []);
  let level = [0];
  while (level.length) {
    const first = place[level[0]];
    const last = place[level.at(-1)];
    const width = last - first + 1;
    best = Math.max(best, width);
    const next = level.flatMap((i) => nodes[i].kids);
    show(`From place ${first} to place ${last}: width ${last} - ${first} + 1 = ${width}. Best so far: ${best}.${first && next.length ? ` For the children, count from ${first} as 0.` : ''}`, level, width);
    for (const i of level) nodes[i].kids.forEach((kid, k) => { place[kid] = 2 * (place[i] - first) + nodes[i].side[k]; });
    level = next;
  }
  show(`The largest width is ${best}, although that level has only two nodes.`, [5, 6], best);
  return frames;
};

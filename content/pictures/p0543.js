// Problem 543 on our own example: the longest way doesn't touch the root.
export default () => {
  const nodes = [
    { text: '8', x: 3, y: 0, kids: [1] },
    { text: '3', x: 2, y: 1, kids: [2, 3] },
    { text: '5', x: 1.1, y: 2, kids: [4, null] },
    { text: '1', x: 2.9, y: 2, kids: [null, 5] },
    { text: '7', x: 0.4, y: 3, kids: [] },
    { text: '9', x: 3.6, y: 3, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.filter((c) => c !== null).map((c) => [i, c]));
  const depth = {};
  let best = 0;
  const frames = [];
  const show = (caption, at, way = []) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, mark: way.includes(i) ? 'found' : i === at ? 'on' : '', under: depth[i] === undefined ? '' : `depth ${depth[i]}` })) },
  });
  show('Work from the bottom up. Every node asks its two sides how deep they are.');
  const walk = (i) => {
    if (i === null || i === undefined) return 0;
    const left = walk(nodes[i].kids[0]);
    const right = walk(nodes[i].kids[1]);
    depth[i] = 1 + Math.max(left, right);
    const better = left + right > best;
    best = Math.max(best, left + right);
    show(left + right === 0 ? `${nodes[i].text} is a leaf. Its depth is 1.`
      : `${nodes[i].text}: left ${left}, right ${right}. The way through it has ${left + right} ${left + right === 1 ? 'edge' : 'edges'}. ${better ? `Best so far: ${best}.` : `The best stays ${best}.`}`, i);
    return depth[i];
  };
  walk(0);
  show(`The longest way has ${best} edges: 7, 5, 3, 1, 9. It doesn't go through the root.`, undefined, [4, 2, 1, 3, 5]);
  return frames;
};

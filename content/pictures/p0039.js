// Problem 39 on our own example: sums of 3, 4 and 5 that make 9.
export default () => {
  const c = [3, 4, 5];
  const target = 9;
  const nodes = [];
  const edges = [];
  let leaf = 0;
  const build = (from, left, picked, depth) => {
    const node = { id: nodes.length, text: String(left), under: picked.length ? `+${picked.at(-1)}` : 'target', y: depth, x: 0, left, picked };
    nodes.push(node);
    const kids = [];
    for (let i = from; i < c.length; i++) {
      if (c[i] > left) continue;
      const kid = build(i, left - c[i], [...picked, c[i]], depth + 1);
      edges.push([node.id, kid.id]);
      kids.push(kid);
    }
    node.end = !kids.length;
    node.x = kids.length ? (kids[0].x + kids.at(-1).x) / 2 : leaf++;
    return node;
  };
  build(0, target, [], 0);
  const view = (at) => ({ tree: { edges, nodes: nodes.map((n) => ({ ...n, mark: n.id === at ? 'on' : n.id > at ? '' : n.left === 0 ? 'found' : 'out' })) } });
  const frames = nodes.map((n) => ({
    caption: !n.picked.length ? `Each node shows what is left of ${target}. Take 3, 4 or 5, and never go back to a smaller one.`
      : n.left === 0 ? `${n.picked.join(' + ')} = ${target}: nothing is left, so record it.`
        : n.end ? `${n.picked.join(' + ')}: ${n.left} is left, and nothing allowed fits. Go back.`
          : `Take ${n.picked.at(-1)}: ${n.left} is left.`,
    ...view(n.id),
  }));
  const good = nodes.filter((n) => n.left === 0).map((n) => n.picked.join(' + '));
  frames.push({ caption: `The answer: ${good.join(' and ')}.`, ...view(nodes.length) });
  return frames;
};

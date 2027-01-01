// Problem 78 on our own example: all subsets of 2, 5 and 8.
export default () => {
  const nums = [2, 5, 8];
  const nodes = [];
  const edges = [];
  let leaf = 0;
  const build = (from, set, depth) => {
    const node = { id: nodes.length, text: set.length ? set.join(' ') : '{ }', y: depth, x: 0, set };
    nodes.push(node);
    const kids = [];
    for (let i = from; i < nums.length; i++) {
      const kid = build(i + 1, [...set, nums[i]], depth + 1);
      edges.push([node.id, kid.id]);
      kids.push(kid);
    }
    node.x = kids.length ? (kids[0].x + kids.at(-1).x) / 2 : 1.1 * leaf++;
    return node;
  };
  build(0, [], 0);
  const view = (at) => ({ tree: { edges, nodes: nodes.map((n) => ({ ...n, mark: n.id === at ? 'on' : n.id < at ? 'found' : 'out' })) } });
  const frames = nodes.map((n) => {
    const last = n.set.at(-1);
    const later = nums.slice(nums.indexOf(last) + 1);
    const text = !n.set.length ? 'Start with the empty set and record it. Any number may come next.'
      : `Add ${last} and record { ${n.set.join(', ')} }. ${later.length ? `After it only ${later.join(' or ')} may follow.` : 'Nothing may follow, so go back.'}`;
    return { caption: text, ...view(n.id) };
  });
  frames.push({ caption: `${nodes.length} sets, and none of them twice. That is 2 · 2 · 2: each number is in or out.`, ...view(nodes.length) });
  return frames;
};

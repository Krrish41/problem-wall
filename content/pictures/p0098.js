// Problem 98 on our own example: a 12 that fits its parent but not the root.
export default () => {
  const nodes = [
    { v: 10, x: 1.6, y: 0, left: 1, right: 2 },
    { v: 5, x: 0.6, y: 1, left: 3, right: 4 },
    { v: 15, x: 2.6, y: 1 },
    { v: 2, x: 0, y: 2 },
    { v: 12, x: 1.2, y: 2 },
  ];
  const edges = nodes.flatMap((n, i) => [n.left, n.right].filter((c) => c !== undefined).map((c) => [i, c]));
  const done = {};
  const frames = [];
  const show = (caption, at, mark = 'on') => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: String(n.v), mark: i === at ? mark : done[i] ?? '' })) },
  });
  show('Every node gets a range in which its value has to lie.');
  const words = (low, high) => (low === null && high === null ? 'any value is fine'
    : low === null ? `it must be smaller than ${high}` : high === null ? `it must be larger than ${low}` : `it must lie between ${low} and ${high}`);
  const check = (i, low, high) => {
    if (i === undefined) return true;
    const { v, left, right } = nodes[i];
    if ((low !== null && v <= low) || (high !== null && v >= high)) {
      show(`${v}: ${words(low, high)}. It doesn't, so this is no search tree.`, i, 'out');
      return false;
    }
    show(`${v}: ${words(low, high)}. Good.`, i);
    done[i] = 'found';
    return check(left, low, v) && check(right, v, high);
  };
  check(0, null, null);
  show('Compared with its parent 5 alone, 12 would look right. The limit 10 came from the root.', 4, 'out');
  return frames;
};

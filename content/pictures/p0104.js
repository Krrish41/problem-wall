// Problem 104 on our own example: depth 4.
export default () => {
  const nodes = [
    { text: '5', x: 1.8, y: 0, kids: [1, 2] },
    { text: '1', x: 0.8, y: 1, kids: [] },
    { text: '8', x: 2.8, y: 1, kids: [3, 4] },
    { text: '6', x: 2.1, y: 2, kids: [] },
    { text: '9', x: 3.5, y: 2, kids: [5] },
    { text: '7', x: 2.9, y: 3, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const depth = {};
  const frames = [];
  const show = (caption, at, way = []) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, under: depth[i] ? `depth ${depth[i]}` : '', mark: way.includes(i) ? 'found' : i === at ? 'on' : '' })) },
  });
  show('Every node asks its children first. An empty place has depth 0.');
  const walk = (i) => {
    const sides = nodes[i].kids.map(walk);
    depth[i] = 1 + Math.max(0, ...sides);
    show(sides.length === 2 ? `${nodes[i].text}: the deeper side has ${Math.max(...sides)}, plus 1 makes ${depth[i]}.`
      : sides.length ? `${nodes[i].text}: one side has ${sides[0]}, the other one is empty. Plus 1 makes ${depth[i]}.`
        : `${nodes[i].text} is a leaf: 0 on both sides, plus 1.`, i);
    return depth[i];
  };
  walk(0);
  show(`The depth is ${depth[0]}. The longest way is 5, 8, 9, 7.`, undefined, [0, 2, 4, 5]);
  return frames;
};

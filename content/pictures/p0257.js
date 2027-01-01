// Problem 257 on our own example: a tree with three leaves.
export default () => {
  const nodes = [
    { text: '7', x: 1.1, y: 0, kids: [1, 2] },
    { text: '3', x: 0, y: 1, kids: [3] },
    { text: '9', x: 2.2, y: 1, kids: [4, 5] },
    { text: '8', x: 0.5, y: 2, kids: [] },
    { text: '1', x: 1.7, y: 2, kids: [] },
    { text: '4', x: 2.7, y: 2, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const out = [];
  const frames = [];
  const show = (caption, path, leaf = false) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, mark: path.includes(i) ? (leaf ? 'found' : 'on') : '' })) },
    rows: [{ label: 'paths found', items: out.length ? out.flatMap((p, i) => (i ? ['', ...p] : p)) : [''] }],
  });
  const walk = (i, path) => {
    const here = [...path, i];
    const names = here.map((n) => nodes[n].text);
    if (!nodes[i].kids.length) {
      out.push(names);
      show(`${nodes[i].text} is a leaf: write down ${names.join('->')}.`, here, true);
      return;
    }
    show(`Add ${nodes[i].text}. The path is ${names.join('->')}.`, here);
    nodes[i].kids.forEach((kid, n) => {
      if (n) show(`Back at ${nodes[i].text}: the path is ${names.join('->')} again. Now take the other child.`, here);
      walk(kid, here);
    });
  };
  walk(0, []);
  show(`Three leaves, so ${out.length} paths.`, []);
  return frames;
};

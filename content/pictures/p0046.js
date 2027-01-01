// Problem 46 on our own example: all orders of a, b and c.
export default () => {
  const items = ['a', 'b', 'c'];
  const nodes = [];
  const edges = [];
  let leaf = 0;
  const build = (order) => {
    const node = { id: nodes.length, text: order || ' ', y: order.length, x: 0 };
    nodes.push(node);
    const kids = items.filter((c) => !order.includes(c)).map((c) => {
      const kid = build(order + c);
      edges.push([node.id, kid.id]);
      return kid;
    });
    node.x = kids.length ? (kids[0].x + kids.at(-1).x) / 2 : leaf++;
    return node;
  };
  build('');
  const done = new Set();
  const frames = [];
  const show = (caption, at) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n) => ({ ...n, mark: n.text === at ? 'on' : done.has(n.text) ? 'found' : at?.startsWith(n.text) ? 'on' : '' })) },
  });
  show('Three places have to be filled. At the first one a, b or c can stand.');
  show('Take a. For the second place b and c are left.', 'a');
  show('Take b. Only c is left.', 'ab');
  done.add('abc');
  show('Take c. All places are filled: record abc.', 'abc');
  show('Take c back, then b as well. At the second place try c.', 'ac');
  done.add('acb');
  show('Now only b is left: record acb.', 'acb');
  done.add('bac').add('bca');
  show('Take a back too. With b in front there are bac and bca.', 'b');
  done.add('cab').add('cba');
  show('With c in front there are cab and cba.', 'c');
  show(`3 · 2 · 1 = ${done.size} orders, one for every leaf of the tree.`);
  return frames;
};

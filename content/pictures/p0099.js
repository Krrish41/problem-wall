// Problem 99 on our own example: 6 and 10 are swapped.
export default () => {
  const nodes = [
    { text: '8', x: 3, y: 0, kids: [1, 2] },
    { text: '4', x: 1.5, y: 1, kids: [3, 4] },
    { text: '12', x: 4.5, y: 1, kids: [5, 6] },
    { text: '2', x: 0.8, y: 2, kids: [] },
    { text: '10', x: 2.2, y: 2, kids: [] },
    { text: '6', x: 3.8, y: 2, kids: [] },
    { text: '14', x: 5.2, y: 2, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const order = [];
  let first;
  let second;
  const frames = [];
  const under = (i) => (i === first ? 'first' : i === second ? 'second' : '');
  const show = (caption, at, done = false) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, under: under(i), mark: done && under(i) ? 'found' : i === at ? 'on' : '' })) },
    rows: [{ label: 'the values in order', items: order.length ? order.map((i) => nodes[i].text) : [''], marks: done ? Object.fromEntries(order.flatMap((i, p) => (under(i) ? [[p, 'found']] : []))) : at === undefined ? {} : { [order.length - 1]: 'on' } }],
  });
  show('Visit the tree in order: left side, node, right side. The values should rise.');
  const walk = (i) => {
    if (i === undefined) return;
    walk(nodes[i].kids[0]);
    const before = order.at(-1);
    order.push(i);
    const [a, b] = [Number(nodes[before]?.text), Number(nodes[i].text)];
    if (a > b) {
      const again = first !== undefined;
      if (!again) first = before;
      second = i;
      show(again ? `${b} comes after ${a}: another fall. first stays, and second moves to ${b}.` : `${b} comes after ${a}: the row falls. first is ${a}, and second is ${b} for now.`, i);
    } else show(before === undefined ? `${b} is the first value.` : `${b} is larger than ${a}. All right.`, i);
    walk(nodes[i].kids[1]);
  };
  walk(0);
  [nodes[first].text, nodes[second].text] = [nodes[second].text, nodes[first].text];
  show(`Swap the values of first and second. Now the row rises: ${order.map((i) => nodes[i].text).join(', ')}.`, undefined, true);
  return frames;
};

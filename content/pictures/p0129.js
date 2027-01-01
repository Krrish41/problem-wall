// Problem 129 on our own example: the numbers 315, 318 and 36.
export default () => {
  const nodes = [
    { text: '3', x: 1.9, y: 0, kids: [1, 2] },
    { text: '1', x: 1, y: 1, kids: [3, 4] },
    { text: '6', x: 2.8, y: 1, kids: [] },
    { text: '5', x: 0.4, y: 2, kids: [] },
    { text: '8', x: 1.6, y: 2, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const found = [];
  const frames = [];
  const show = (caption, path, leaf = false) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, mark: path.includes(i) ? (leaf ? 'found' : 'on') : '' })) },
    rows: [{ label: 'finished numbers', items: found.length ? [...found] : [''], marks: leaf ? { [found.length - 1]: 'found' } : {} }],
  });
  show('Each way from the root to a leaf is one number. Hand it down, digit by digit.', []);
  const walk = (i, number, path) => {
    const here = [...path, i];
    const now = number * 10 + Number(nodes[i].text);
    const how = path.length ? `${number} * 10 + ${nodes[i].text} = ${now}` : `The root starts with ${now}`;
    if (!nodes[i].kids.length) {
      found.push(now);
      show(`${how}. This is a leaf, so ${now} is finished.`, here, true);
      return;
    }
    show(`${how}.`, here);
    nodes[i].kids.forEach((kid) => walk(kid, now, here));
  };
  walk(0, 0, []);
  show(`${found.join(' + ')} = ${found.reduce((a, b) => a + b)}.`, []);
  return frames;
};

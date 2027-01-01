// Problem 127 on our own example: from cold to warm.
export default () => {
  const nodes = [
    { v: 'cold', x: 0, y: 1 },
    { v: 'cord', x: 1.3, y: 0.4 }, { v: 'gold', x: 1.3, y: 1.6 },
    { v: 'card', x: 2.6, y: 0 }, { v: 'word', x: 2.6, y: 1 },
    { v: 'ward', x: 3.9, y: 0.5 },
    { v: 'warm', x: 5.2, y: 0.5 },
  ];
  const edges = [['cold', 'cord'], ['cold', 'gold'], ['cord', 'card'], ['cord', 'word'], ['card', 'ward'], ['word', 'ward'], ['ward', 'warm']];
  const show = (caption, now, done = [], way = []) => ({
    caption,
    tree: { edges: edges.map((e) => e.map((v) => nodes.findIndex((n) => n.v === v))), nodes: nodes.map((n) => ({ id: n.v, x: n.x, y: n.y, text: n.v, mark: way.includes(n.v) ? 'found' : now.includes(n.v) ? 'on' : done.includes(n.v) ? 'out' : '' })) },
  });
  return [
    show('Two words are connected if one letter is different. Look for the shortest way from cold to warm.', []),
    show('Start with cold. The chain has 1 word.', ['cold']),
    show('From cold you reach cord and gold. Chains with 2 words.', ['cord', 'gold'], ['cold']),
    show('From cord you reach card and word. Chains with 3 words.', ['card', 'word'], ['cold', 'cord', 'gold']),
    show('From card you reach ward. word leads there as well, but ward is out of the set already. 4 words.', ['ward'], ['cold', 'cord', 'gold', 'card', 'word']),
    show('From ward you reach warm. 5 words.', ['warm'], ['cold', 'cord', 'gold', 'card', 'word', 'ward']),
    show('The shortest chain has 5 words: cold, cord, card, ward, warm.', [], ['gold', 'word'], ['cold', 'cord', 'card', 'ward', 'warm']),
  ];
};

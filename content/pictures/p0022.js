// Problem 22 for n = 2: the tree of all started texts.
export default () => {
  const nodes = [
    { text: '', x: 1.6, y: 0 },
    { text: '(', x: 1.6, y: 1 },
    { text: '((', x: 0.6, y: 2 },
    { text: '(()', x: 0.6, y: 3 },
    { text: '(())', x: 0.6, y: 4 },
    { text: '()', x: 2.6, y: 2 },
    { text: '()(', x: 2.6, y: 3 },
    { text: '()()', x: 2.6, y: 4 },
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 7]];
  const out = [];
  const frames = [];
  const show = (caption, at, upTo) => frames.push({
    caption,
    tree: { edges: edges.filter(([, b]) => b <= upTo), nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: i <= upTo ? n.text : '', mark: i === at ? (n.text.length === 4 ? 'found' : 'on') : i <= upTo ? '' : 'out' })) },
    rows: [{ label: 'found', items: out.length ? [...out] : [''] }],
  });
  show('n = 2. Start with an empty text. Only an opening bracket is possible.', 0, 0);
  show('1 open, 0 closed. Both signs are possible now. Try ( first.', 1, 1);
  show('2 open: no opening bracket is left, so only ) can follow.', 2, 2);
  show('2 open, 1 closed. Again only ) can follow.', 3, 3);
  out.push('(())');
  show('4 signs: the first text is finished.', 4, 4);
  show('Back to the first bracket, and now try ). 1 open, 1 closed: nothing is left to close.', 5, 5);
  show('So ( follows.', 6, 6);
  out.push('()()');
  show('And then ). The second text is finished. No wrong text was ever started.', 7, 7);
  return frames;
};

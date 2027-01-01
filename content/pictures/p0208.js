// Problem 208 on our own example: three questions to a small trie.
export default () => {
  const root = { children: {}, word: false };
  for (const w of ['sea', 'seat', 'sun']) {
    let at = root;
    for (const c of w) at = (at.children[c] ??= { children: {}, word: false });
    at.word = true;
  }
  const frames = [];
  const show = (caption, path, end = 'on') => {
    const nodes = [];
    const edges = [];
    let leaf = 0;
    const walk = (node, letter, depth) => {
      const id = nodes.length;
      const place = path.indexOf(node);
      const entry = { id, x: 0, y: depth, text: letter, under: node.word ? 'word' : '', mark: place < 0 ? '' : place === path.length - 1 ? end : 'on' };
      nodes.push(entry);
      const xs = Object.entries(node.children).map(([c, child]) => {
        edges.push([id, nodes.length]);
        return walk(child, c, depth + 1);
      });
      entry.x = xs.length ? (xs[0] + xs.at(-1)) / 2 : 1.4 * leaf++;
      return entry.x;
    };
    walk(root, '', 0);
    frames.push({ caption, tree: { nodes, edges } });
  };
  const ask = (kind, text) => {
    let at = root;
    const path = [root];
    for (const [i, c] of [...text].entries()) {
      if (!at.children[c]) {
        show(`${kind}("${text}"): after "${text.slice(0, i)}" there is no ${c}. The answer is false.`, path, 'out');
        return;
      }
      at = at.children[c];
      path.push(at);
    }
    const yes = kind === 'startsWith' || at.word;
    show(`${kind}("${text}"): the path exists${kind === 'search' ? (at.word ? ' and a word ends here' : ', but no word ends here') : ', and that is enough'}. The answer is ${yes}.`, path, yes ? 'found' : 'out');
  };
  show('sea, seat and sun are stored. The mark "word" says where a word ends.', []);
  ask('search', 'sea');
  ask('search', 'se');
  ask('startsWith', 'se');
  ask('search', 'sets');
  return frames;
};

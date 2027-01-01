// Problem 211 on our own example: the question "b.t" goes to a trie of four words.
export default () => {
  const root = { children: {}, word: false };
  for (const w of ['bag', 'bed', 'bet', 'cat']) {
    let at = root;
    for (const c of w) at = (at.children[c] ??= { children: {}, word: false });
    at.word = true;
  }
  const ask = 'b.t';
  const frames = [];
  const tried = [];
  const show = (caption, path, end = 'on') => {
    const nodes = [];
    const edges = [];
    let leaf = 0;
    const walk = (node, letter, depth) => {
      const id = nodes.length;
      const place = path.indexOf(node);
      const mark = place >= 0 ? (place === path.length - 1 ? end : 'on') : tried.includes(node) ? 'out' : '';
      const entry = { id, x: 0, y: depth, text: letter, under: node.word ? 'word' : '', mark };
      nodes.push(entry);
      const xs = Object.entries(node.children).map(([c, child]) => {
        edges.push([id, nodes.length]);
        return walk(child, c, depth + 1);
      });
      entry.x = xs.length ? (xs[0] + xs.at(-1)) / 2 : 1.3 * leaf++;
      return entry.x;
    };
    walk(root, '', 0);
    frames.push({ caption, tree: { nodes, edges }, rows: [{ label: 'question', items: [...ask], marks: { [path.length - 1]: 'on' } }] });
  };
  const find = (node, i, path, text) => {
    if (i === ask.length) {
      show(`All letters are used and a word ends here: "${text}" fits. The answer is true.`, path, 'found');
      return node.word;
    }
    const c = ask[i];
    const ways = c === '.' ? Object.keys(node.children) : [c];
    if (c === '.') show(`The dot can be any letter. After "${text}" there are ${ways.join(' and ')}: try one after the other.`, path);
    else if (!node.children[c]) {
      show(`After "${text}" there is no ${c}. Go back.`, path, 'out');
      return false;
    } else show(`The next letter is ${c}: follow it.`, path);
    for (const way of ways) {
      const child = node.children[way];
      if (c === '.') show(`Try ${way}.`, [...path, child]);
      if (find(child, i + 1, [...path, child], text + way)) return true;
      tried.push(child);
    }
    return false;
  };
  show(`Does a stored word fit "${ask}"? The dot stands for any letter.`, []);
  find(root, 0, [root], '');
  return frames;
};

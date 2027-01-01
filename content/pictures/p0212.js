// Problem 212 on our own example: one walk through a grid and a trie at the same time.
export default () => {
  const grid = ['cat', 'ord', 'xem'].map((line) => [...line]);
  const words = ['cat', 'card', 'ore'];
  const root = { children: {} };
  for (const w of words) {
    let at = root;
    for (const c of w) at = (at.children[c] ??= { children: {} });
    at.word = w;
  }
  const found = [];
  const frames = [];
  const show = (caption, cells, path, hit = false) => {
    const nodes = [];
    const edges = [];
    let leaf = 0;
    const walk = (node, letter, depth) => {
      const id = nodes.length;
      const entry = { id, x: 0, y: depth, text: letter, under: node.word ? 'word' : '', mark: found.includes(node.word) ? 'found' : path.includes(node) ? 'on' : '' };
      nodes.push(entry);
      const xs = Object.entries(node.children).map(([c, child]) => {
        edges.push([id, nodes.length]);
        return walk(child, c, depth + 1);
      });
      entry.x = xs.length ? (xs[0] + xs.at(-1)) / 2 : leaf++;
      return entry.x;
    };
    walk(root, '', 0);
    frames.push({
      caption,
      tree: { nodes, edges },
      grid: { cells: grid, marks: Object.fromEntries(cells.map(([r, c]) => [`${r},${c}`, hit ? 'found' : 'on'])) },
    });
  };
  const around = ([r, c], used) => [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]
    .filter(([y, x]) => grid[y]?.[x] && !used.some(([a, b]) => a === y && b === x));
  const walk = (cell, node, cells, path, text) => {
    if (node.word) {
      found.push(node.word);
      show(`A word ends here: "${node.word}" is found.`, cells, path, true);
    }
    const near = around(cell, cells);
    const ways = near.filter(([r, c]) => node.children[grid[r][c]]);
    const letters = Object.keys(node.children);
    if (letters.length) {
      show(`"${text}": around it lie ${near.map(([r, c]) => grid[r][c]).join(', ')}. The trie goes on with ${letters.join(' or ')}.`, cells, path);
    }
    for (const [r, c] of ways) {
      const child = node.children[grid[r][c]];
      walk([r, c], child, [...cells, [r, c]], [...path, child], text + grid[r][c]);
    }
  };
  show(`The words ${words.join(', ')} are in the trie. Walk through the grid and the trie together.`, [], []);
  grid.forEach((line, r) => line.forEach((letter, c) => {
    const node = root.children[letter];
    if (node) walk([r, c], node, [[r, c]], [root, node], letter);
  }));
  show('No word begins with one of the other letters, so each of them costs a single look.', [], []);
  return frames;
};

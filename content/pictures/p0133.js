// Problem 133 on our own example: copy a graph of four nodes that has a loop.
export default () => {
  const places = [[0, 0], [1.6, 0], [1.6, 1.3], [0, 1.3]];
  const next = { A: ['B', 'C'], B: ['A', 'C'], C: ['A', 'B', 'D'], D: ['C'] };
  const names = Object.keys(next);
  const copies = {};
  const frames = [];
  const show = (caption, path) => {
    const made = Object.keys(copies);
    const edges = [];
    names.forEach((a, i) => names.forEach((b, j) => { if (i < j && next[a].includes(b)) edges.push([i, j]); }));
    const copyEdges = [];
    for (const a of made) {
      for (const b of copies[a]) {
        const [i, j] = [names.indexOf(a) + 4, names.indexOf(b) + 4];
        if (!copyEdges.some(([x, y]) => x === j && y === i)) copyEdges.push([i, j]);
      }
    }
    frames.push({
      caption,
      tree: {
        nodes: [
          ...places.map(([x, y], i) => ({ id: i, x, y, text: names[i], mark: path.at(-1) === names[i] ? 'on' : copies[names[i]] ? 'out' : '' })),
          ...places.map(([x, y], i) => ({ id: i + 4, x: x + 3.4, y, text: copies[names[i]] ? `${names[i]}'` : '?', mark: copies[names[i]] ? 'found' : 'out' })),
        ],
        edges: [...edges, ...copyEdges],
      },
      rows: [{ label: 'in the map', items: made.length ? made : [''] }],
    });
  };
  const copy = (name, path) => {
    copies[name] = [];
    show(`${name} is new. Create its copy ${name}' and put it into the map at once.`, path);
    for (const other of next[name]) {
      if (copies[other]) {
        copies[name].push(other);
        show(`${name} has the neighbour ${other}. It is in the map, so take ${other}' and don't walk on.`, path);
      } else {
        copy(other, [...path, other]);
        copies[name].push(other);
        show(`Back at ${name}: join ${name}' to ${other}'.`, path);
      }
    }
  };
  show('The graph is on the left. On the right its copy will grow.', []);
  copy('A', ['A']);
  return frames;
};

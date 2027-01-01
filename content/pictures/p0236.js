// Problem 236 on our own example: p = 1 and q = 7.
export default () => {
  const nodes = [
    { text: '4', x: 2.6, y: 0, kids: [1, 2] },
    { text: '9', x: 1.4, y: 1, kids: [3, 4] },
    { text: '2', x: 3.8, y: 1, kids: [] },
    { text: '1', x: 0.7, y: 2, kids: [] },
    { text: '5', x: 2.1, y: 2, kids: [5, 6] },
    { text: '8', x: 1.5, y: 3, kids: [] },
    { text: '7', x: 2.7, y: 3, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const wanted = [3, 6];
  const answer = {};
  const frames = [];
  const show = (caption, at, done = false) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: n.text, under: answer[i] === undefined ? (wanted.includes(i) ? (i === 3 ? 'p' : 'q') : '') : answer[i] === null ? 'null' : `gives ${nodes[answer[i]].text}`, mark: done && i === 1 ? 'found' : i === at ? 'on' : '' })) },
  });
  show('Find the lowest node that has both p = 1 and q = 7 below it.');
  const walk = (i) => {
    if (wanted.includes(i)) {
      answer[i] = i;
      show(`${nodes[i].text} is ${i === 3 ? 'p' : 'q'}. Return it.`, i);
      return i;
    }
    const sides = nodes[i].kids.map(walk).filter((s) => s !== null);
    answer[i] = sides.length === 2 ? i : sides[0] ?? null;
    show(sides.length === 2 ? `${nodes[i].text} gets ${nodes[sides[0]].text} from the left and ${nodes[sides[1]].text} from the right. Here they meet: return ${nodes[i].text}.`
      : sides.length ? `${nodes[i].text} gets ${nodes[sides[0]].text} from one side only. Pass it on.` : `Nothing at ${nodes[i].text} or below it: null.`, i);
    return answer[i];
  };
  walk(0);
  show('The answer is 9.', undefined, true);
  return frames;
};

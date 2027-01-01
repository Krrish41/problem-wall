// Problem 997 on our own example: four people, and who trusts whom.
export default () => {
  const n = 4;
  const trust = [[1, 2], [1, 3], [4, 3], [2, 3]];
  const places = [[0, 0], [1, 1.4], [2.5, 0.4], [4.1, 0.4]];
  const score = [0, 0, 0, 0];
  const frames = [];
  const show = (caption, marks = {}) => frames.push({
    caption,
    tree: {
      arrows: true,
      nodes: places.map(([x, y], i) => ({ id: i, x, y, text: String(i + 1), under: `score ${score[i]}`, mark: marks[i + 1] ?? '' })),
      edges: trust.map(([a, b]) => [a - 1, b - 1]),
    },
  });
  show('An arrow goes from a person to somebody that person trusts. All scores start at 0.');
  for (const [a, b] of trust) {
    score[a - 1]--;
    score[b - 1]++;
    show(`${a} trusts ${b}: one point less for ${a}, one point more for ${b}.`, { [a]: 'out', [b]: 'on' });
  }
  const judge = score.indexOf(n - 1) + 1;
  show(`The judge needs ${n - 1} points, one from each of the others. Person ${judge} has them.`, { [judge]: 'found' });
  return frames;
};

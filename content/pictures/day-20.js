// The worked example of day 20: from 3 to 10 with * 2 and - 1.
export default () => {
  const nodes = [
    { v: 3, x: 0, y: 1.5 },
    { v: 6, x: 1.2, y: 0.7 }, { v: 2, x: 1.2, y: 2.3 },
    { v: 12, x: 2.4, y: 0 }, { v: 5, x: 2.4, y: 1 }, { v: 4, x: 2.4, y: 2 }, { v: 1, x: 2.4, y: 3 },
    { v: 11, x: 3.6, y: 0 }, { v: 10, x: 3.6, y: 1 },
  ];
  const edges = [[3, 6], [3, 2], [6, 12], [6, 5], [2, 4], [2, 1], [12, 11], [5, 10]];
  const show = (caption, known, now, way = []) => ({
    caption,
    tree: {
      arrows: true,
      edges: edges.filter(([, b]) => known.includes(b)).map((e) => e.map((v) => nodes.findIndex((n) => n.v === v))),
      nodes: nodes.map((n) => ({ id: n.v, x: n.x, y: n.y, text: known.includes(n.v) ? String(n.v) : '', mark: way.includes(n.v) ? 'found' : now.includes(n.v) ? 'on' : known.includes(n.v) ? '' : 'out' })),
    },
  });
  return [
    show('You hold 3 and want 10. A step doubles the number or takes 1 away.', [3], [3]),
    show('With 1 step you reach 6 and 2.', [3, 6, 2], [6, 2]),
    show('With 2 steps: 12 and 5 from the 6, then 4 and 1 from the 2.', [3, 6, 2, 12, 5, 4, 1], [12, 5, 4, 1]),
    show('With 3 steps: 11 from the 12. 24 would be too large. From 5 you reach 10.', [3, 6, 2, 12, 5, 4, 1, 11, 10], [11, 10]),
    show('10 is reached for the first time, so 3 steps are the fewest: 3, 6, 5, 10.', [3, 6, 2, 12, 5, 4, 1, 11, 10], [], [3, 6, 5, 10]),
  ];
};

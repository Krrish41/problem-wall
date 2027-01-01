// Problem 2477 on our own example: six cities, two seats per car.
export default () => {
  const seats = 2;
  const nodes = [
    { x: 2.4, y: 0, kids: [2, 4] },
    { x: 0.6, y: 2, kids: [] },
    { x: 1.4, y: 1, kids: [1, 3] },
    { x: 2.2, y: 2, kids: [5] },
    { x: 3.6, y: 1, kids: [] },
    { x: 2.8, y: 3, kids: [] },
  ];
  const edges = nodes.flatMap((n, i) => n.kids.map((c) => [i, c]));
  const people = {};
  let fuel = 0;
  const frames = [];
  const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const show = (caption, at, done = false) => frames.push({
    caption,
    tree: { edges, nodes: nodes.map((n, i) => ({ id: i, x: n.x, y: n.y, text: String(i), under: people[i] && i ? count(people[i], 'person', 'people') : '', mark: done ? (i ? '' : 'found') : i === at ? 'on' : '' })) },
    rows: [{ label: 'litres so far', items: [fuel], marks: done ? { 0: 'found' } : {} }],
  });
  show(`Everyone drives to city 0. A car has ${seats} seats. Count for every road how many people use it.`);
  const walk = (city) => {
    const sides = nodes[city].kids.map(walk);
    people[city] = 1 + sides.reduce((a, b) => a + b, 0);
    if (!city) return people[city];
    const cars = Math.ceil(people[city] / seats);
    fuel += cars;
    show(`City ${city}: ${sides.length ? `1 + ${sides.join(' + ')} = ${people[city]} people` : '1 person'}. The road up needs ${count(cars, 'car', 'cars')}, so ${count(cars, 'litre', 'litres')}.`, city);
    return people[city];
  };
  walk(0);
  show(`All roads are counted: ${fuel} litres.`, 0, true);
  return frames;
};

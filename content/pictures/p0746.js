// Problem 746 on our own example: five stairs.
export default () => {
  const cost = [3, 8, 2, 6, 1];
  const n = cost.length;
  const reach = [0, 0];
  const from = [-1, -1];
  const frames = [];
  const show = (caption, paid = {}, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'price of each stair', items: [...cost, 'top'], marks: paid },
      { label: 'cheapest way to get there', items: Array.from({ length: n + 1 }, (_, i) => reach[i] ?? ''), index: true, marks },
    ],
  });
  show('You may start on stair 0 or 1. Getting there costs nothing. You pay when you leave a stair.', {}, { 0: 'found', 1: 'found' });
  for (let i = 2; i <= n; i++) {
    const one = reach[i - 1] + cost[i - 1];
    const two = reach[i - 2] + cost[i - 2];
    reach[i] = Math.min(one, two);
    from[i] = one <= two ? i - 1 : i - 2;
    show(`${i === n ? 'The top' : `Stair ${i}`}: from ${i - 1} it is ${reach[i - 1]} + ${cost[i - 1]} = ${one}, from ${i - 2} it is ${reach[i - 2]} + ${cost[i - 2]} = ${two}. Take ${reach[i]}.`, { [i - 1]: 'on', [i - 2]: 'on' }, { [i - 1]: 'on', [i - 2]: 'on', [i]: 'found' });
  }
  const way = [];
  for (let i = from[n]; i >= 0; i = from[i]) way.unshift(i);
  show(`The top costs ${reach[n]}: stairs ${way.join(', ')} with ${way.map((i) => cost[i]).join(' + ')}.`, Object.fromEntries(way.map((i) => [i, 'found'])), { [n]: 'found' });
  return frames;
};

// Problem 322 on our own example: pay 6 with the coins 1, 3 and 4.
export default () => {
  const coins = [1, 3, 4];
  const amount = 6;
  const fewest = [0];
  const last = [];
  const frames = [];
  const show = (caption, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'coins', items: coins },
      { label: 'fewest coins for each amount', items: Array.from({ length: amount + 1 }, (_, s) => fewest[s] ?? ''), index: true, marks },
    ],
  });
  show('The amount 0 needs 0 coins. Fill in the other amounts from left to right.', { 0: 'found' });
  for (let sum = 1; sum <= amount; sum++) {
    const ways = coins.filter((c) => c <= sum);
    const best = ways.reduce((a, b) => (fewest[sum - b] < fewest[sum - a] ? b : a));
    const marks = Object.fromEntries(ways.map((c) => [sum - c, 'on']));
    fewest[sum] = fewest[sum - best] + 1;
    last[sum] = best;
    show(`Amount ${sum}: the last coin can be ${ways.join(', ').replace(/, (\d+)$/, ' or $1')}. Best is ${best}: ${fewest[sum - best]} + 1 = ${fewest[sum]}.`, { ...marks, [sum]: 'found' });
  }
  const used = [];
  for (let s = amount; s > 0; s -= last[s]) used.push(last[s]);
  show(`${amount} = ${used.join(' + ')}, so ${used.length} coins. Largest coin first would need three: 4 + 1 + 1.`, { [amount]: 'found' });
  return frames;
};

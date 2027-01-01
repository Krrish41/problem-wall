// Problem 518 on our own example: pay 8 with the coins 2, 3 and 5.
export default () => {
  const coins = [2, 3, 5];
  const amount = 8;
  const ways = [1, ...Array(amount).fill(0)];
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'coins', items: coins, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'number of ways for each amount', items: [...ways], index: true, marks },
    ],
  });
  show('There is one way to pay 0: no coin at all. All other boxes start at 0.');
  coins.forEach((coin, i) => {
    const before = [...ways];
    for (let s = coin; s <= amount; s++) ways[s] += ways[s - coin];
    if (i === 0) show('Only with 2: every even amount has exactly one way.', i, Object.fromEntries(ways.flatMap((v, s) => (v ? [[s, 'found']] : []))));
    else {
      show(`Now ${coin} is allowed as well. For 8 add the box of 8 - ${coin} = ${8 - coin}: ${before[8]} + ${ways[8 - coin]} = ${ways[8]}.`, i, { [8 - coin]: 'on', 8: 'found' });
    }
  });
  show('There are 3 ways: 2 + 2 + 2 + 2, 2 + 3 + 3 and 3 + 5.', undefined, { 8: 'found' });
  return frames;
};

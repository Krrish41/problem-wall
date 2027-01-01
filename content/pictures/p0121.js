// Problem 121 on our own example: seven days.
export default () => {
  const prices = [6, 3, 7, 5, 9, 2, 4];
  const frames = [];
  let low = 0;
  let best = 0;
  let trade = [];
  const show = (caption, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'prices', items: prices, index: true, marks },
      { label: 'cheapest so far, best profit so far', items: frames.length ? [prices[low], best] : ['', ''] },
    ],
  });
  show('For each day ask: what would a sale today bring, if you had bought at the lowest price so far?');
  prices.forEach((price, i) => {
    if (price < prices[low] || i === 0) {
      low = i;
      show(i ? `${price} is a new lowest price. Buying and selling today brings 0.` : `The first price is ${price}. It is the lowest one so far.`, { [i]: 'on' });
      return;
    }
    const profit = price - prices[low];
    const better = profit > best;
    if (better) {
      best = profit;
      trade = [low, i];
    }
    show(`Sell at ${price}: ${price} - ${prices[low]} = ${profit}. ${better ? 'That is the best so far.' : `The best stays ${best}.`}`, { [low]: 'on', [i]: better ? 'found' : 'on' });
  });
  show(`Buy at ${prices[trade[0]]} and sell at ${prices[trade[1]]}: the profit is ${best}.`, { [trade[0]]: 'found', [trade[1]]: 'found' });
  return frames;
};

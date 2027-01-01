// The worked example of day 26: the order with the smallest total waiting time.
export default () => {
  const frames = [];
  const spans = (order) => {
    let now = 0;
    return order.map((m, lane) => {
      const from = now;
      now += m;
      return { from, to: now, lane, text: String(m) };
    });
  };
  const show = (caption, order, marks = {}) => {
    const bars = spans(order);
    frames.push({
      caption,
      spans: { label: 'who is served from when to when', range: [0, 16], spans: bars.map((b, i) => ({ ...b, mark: marks[i] ?? '' })) },
      rows: [{ label: 'minutes of waiting', items: bars.map((b) => b.from), marks }],
    });
  };
  show('In the order 5, 2, 8, 1 they wait 0 + 5 + 7 + 15 = 27 minutes.', [5, 2, 8, 1]);
  show('8 stands before 1. Everybody behind a long job waits for it.', [5, 2, 8, 1], { 2: 'on', 3: 'on' });
  show('Swap them: the 1 waits 8 minutes less, the 8 waits only 1 minute more. 20 in total.', [5, 2, 1, 8], { 2: 'found', 3: 'found' });
  show('5 stands before 2. Swap them: 17 in total.', [2, 5, 1, 8], { 0: 'found', 1: 'found' });
  show('5 stands before 1. Swap them: 13 in total.', [2, 1, 5, 8], { 1: 'found', 2: 'found' });
  show('2 stands before 1. Swap them: 12 in total.', [1, 2, 5, 8], { 0: 'found', 1: 'found' });
  show('No longer one stands before a shorter one. So 12 is the smallest total.', [1, 2, 5, 8], { 0: 'found', 1: 'found', 2: 'found', 3: 'found' });
  return frames;
};

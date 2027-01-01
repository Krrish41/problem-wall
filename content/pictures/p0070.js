// Problem 70 on our own example: six stairs.
export default () => {
  const n = 6;
  const ways = [1, 1];
  const frames = [];
  const show = (caption, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'stair', items: Array.from({ length: n + 1 }, (_, i) => i) },
      { label: 'ways to get there', items: Array.from({ length: n + 1 }, (_, i) => ways[i] ?? ''), marks },
    ],
  });
  show('Stair 0 is the floor: one way, which is to do nothing. To stair 1 there is one way as well.', { 0: 'on', 1: 'on' });
  for (let i = 2; i <= n; i++) {
    ways[i] = ways[i - 1] + ways[i - 2];
    show(`Stair ${i}: the last step came from ${i - 2} or from ${i - 1}. ${ways[i - 2]} + ${ways[i - 1]} = ${ways[i]} ways.`, { [i - 2]: 'on', [i - 1]: 'on', [i]: 'found' });
  }
  return frames;
};

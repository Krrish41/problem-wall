// Problem 1927 on our own example: 45? and ???.
export default () => {
  const left = ['4', '5', '?'];
  const right = ['?', '?', '?'];
  const frames = [];
  const worth = (half) => half.reduce((a, c) => a + (c === '?' ? 4.5 : Number(c)), 0);
  const show = (caption, l = {}, r = {}) => frames.push({
    caption,
    rows: [
      { label: `left half, worth ${worth(left)}`, items: [...left], marks: l },
      { label: `right half, worth ${worth(right)}`, items: [...right], marks: r },
    ],
  });
  show('Count every gap as 4.5. Left: 4 + 5 + 4.5 = 13.5. Right: 3 * 4.5 = 13.5. Equal, so Bob can win.');
  left[2] = '9';
  show('Alice writes 9 on the left. The left half is ahead now.', { 2: 'on' });
  right[0] = '9';
  show('Bob writes the same digit on the right. Balance again.', {}, { 0: 'found' });
  right[1] = '2';
  show('Alice writes 2. There is no gap on the left any more.', {}, { 1: 'on' });
  right[2] = '7';
  show('Bob writes 9 - 2 = 7. Two gaps on one side bring 9 together.', {}, { 2: 'found' });
  show('18 on both sides: Bob wins, so the answer is false. If the halves had started unequal, Alice would win.', { 0: 'found', 1: 'found', 2: 'found' }, { 0: 'found', 1: 'found', 2: 'found' });
  return frames;
};

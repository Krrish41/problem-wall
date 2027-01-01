// Problem 5 on our own example: banana.
export default () => {
  const s = [...'banana'];
  const frames = [];
  let best = '';
  const show = (caption, marks = {}, pointers = {}) => frames.push({
    caption,
    rows: [
      { label: 'the text', items: s, index: true, pointers, marks },
      { label: 'the longest so far', items: best ? [...best] : [''] },
    ],
  });
  show('Each letter can be the middle. Grow to both sides as long as the letters are equal.');
  s.forEach((letter, m) => {
    let [i, j] = [m, m];
    while (i >= 0 && j < s.length && s[i] === s[j]) {
      i--;
      j++;
    }
    const piece = s.slice(i + 1, j).join('');
    const better = piece.length > best.length;
    if (better) best = piece;
    const stop = i >= 0 && j < s.length ? `${s[i]} and ${s[j]} differ` : 'the text ends';
    const marks = Object.fromEntries(Array.from({ length: j - i - 1 }, (_, k) => [i + 1 + k, 'found']));
    marks[m] = 'on';
    show(`Middle ${m}, ${letter}: ${piece}. Then ${stop}.${better ? ' The longest so far.' : ''}`, marks, { middle: m });
  });
  show('Between two letters nothing grows here, because no two neighbours are equal. The answer is anana.', { 1: 'found', 2: 'found', 3: 'found', 4: 'found', 5: 'found' });
  return frames;
};

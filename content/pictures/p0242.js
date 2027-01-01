// Problem 242 on our own example: stone and notes.
export default () => {
  const s = [...'stone'];
  const t = [...'notes'];
  const letters = ['e', 'n', 'o', 's', 't'];
  const count = letters.map(() => 0);
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'the first word, s', items: s, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'the second word, t', items: t, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'letters', items: letters },
      { label: 'their counts', items: [...count], marks },
    ],
  });
  show('Both words have 5 letters. All counts start at 0. The other 21 letters are left out here.');
  s.forEach((a, i) => {
    const b = t[i];
    count[letters.indexOf(a)]++;
    count[letters.indexOf(b)]--;
    show(a === b ? `Both have ${a} here: add 1 and take 1 away.` : `stone has ${a} here: add 1. notes has ${b}: take 1 away.`, i,
      { [letters.indexOf(a)]: 'on', [letters.indexOf(b)]: 'on' });
  });
  show('Every count is 0 again. The words have the same letters, equally often.', undefined, Object.fromEntries(letters.map((_, i) => [i, 'found'])));
  return frames;
};

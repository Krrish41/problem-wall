// Problem 76 on our own example: the shortest stretch of "caebbac" that holds a, b and c.
export default () => {
  const s = [...'caebbac'];
  const names = ['a', 'b', 'c'];
  const need = { a: 1, b: 1, c: 1 };
  let missing = 3;
  let left = 0;
  let best = null;
  const frames = [];
  const show = (caption, right, window = [left, right]) => frames.push({
    caption,
    rows: [
      { label: 'text', items: s, window },
      { label: 'still needed: a, b, c', items: names.map((c) => need[c]) },
    ],
  });
  show('Find the shortest stretch that holds a, b and c. A number below 0 means too many.', -1, [0, -1]);
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (c in need && need[c]-- > 0) missing--;
    show(`${c} enters. ${missing ? `${missing === 1 ? 'One letter is' : `${missing} letters are`} still missing.` : 'Nothing is missing.'}`, right);
    while (missing === 0) {
      const length = right - left + 1;
      const better = !best || length < best[1] - best[0] + 1;
      if (better) best = [left, right];
      const out = s[left];
      left++;
      if (out in need && ++need[out] > 0) missing++;
      show(`${better ? `Length ${length} is the shortest so far.` : `Length ${length} is not shorter.`} Then ${out} leaves${missing ? ', and now it is missing' : out in need ? ', there is still enough of it' : ', it is not needed'}.`, right);
    }
  }
  const answer = s.slice(best[0], best[1] + 1);
  for (const c of names) need[c] = 1 - answer.filter((x) => x === c).length;
  show(`The shortest stretch is "${answer.join('')}".`, 0, best);
  return frames;
};

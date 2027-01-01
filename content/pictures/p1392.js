// Problem 1392 on our own example: abacabab.
export default () => {
  const s = [...'abacabab'];
  const border = [0];
  let k = 0;
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'word', items: s, index: true, marks, pointers: i === undefined ? {} : i === k ? { 'k, i': i } : { k, i } },
      { label: 'border: letters at both ends up to here', items: s.map((_, p) => border[p] ?? '') },
    ],
  });
  show('k is how many letters stand at the front and at the end, for the part up to i. At first k is 0.', 1);
  for (let i = 1; i < s.length; i++) {
    while (k > 0 && s[i] !== s[k]) {
      const old = k;
      const [a, b] = [s[i], s[k]];
      k = border[k - 1];
      show(`${a} isn't ${b}, so the piece with ${old} ${old === 1 ? 'letter' : 'letters'} can't grow. The next shorter one has ${k}.`, i, { [i]: 'on' });
    }
    const at = k;
    const same = s[i] === s[k];
    if (same) k++;
    border[i] = k;
    k = at;
    show(same ? `${s[i]} equals ${s[at]} at place ${at}. The piece grows to ${at + 1}: ${s.slice(0, at + 1).join('')}.` : `${s[i]} isn't ${s[at]}, and there is no shorter piece. The border is 0.`, i, same ? { [i]: 'found', [at]: 'found' } : { [i]: 'on' });
    k = border[i];
  }
  const best = border.at(-1);
  const both = Object.fromEntries(s.flatMap((_, p) => (p < best || p >= s.length - best ? [[p, 'found']] : [])));
  show(`The last entry is ${best}. So ${s.slice(0, best).join('')} stands at the front and at the end.`, undefined, both);
  return frames;
};

// Problem 438 on our own example: sat in tastats.
export default () => {
  const s = [...'tastats'];
  const p = [...'sat'];
  const letters = ['a', 's', 't'];
  const need = letters.map(() => 1);
  const found = [];
  let left = 0;
  const frames = [];
  const show = (caption, right, hit = false) => frames.push({
    caption,
    rows: [
      { label: 's', items: s, index: true, ...(right === undefined || left > right ? {} : { window: [left, right] }), marks: hit ? Object.fromEntries(p.map((_, i) => [left + i, 'found'])) : right === undefined ? {} : { [right]: 'on' } },
      { label: 'letters', items: letters },
      { label: 'the window may still take', items: [...need] },
      { label: 'found at', items: found.length ? [...found] : [''] },
    ],
  });
  show('Look for the letters of sat in any order. The window may take one a, one s and one t.');
  s.forEach((c, right) => {
    const at = letters.indexOf(c);
    need[at]--;
    const gone = [];
    while (need[at] < 0) {
      need[letters.indexOf(s[left])]++;
      gone.push(s[left]);
      left++;
    }
    const full = right - left + 1 === p.length;
    if (full) found.push(left);
    show(`${c} comes in. ${gone.length ? `That is one ${c} too many, so ${gone.join(' and ')} ${gone.length === 1 ? 'goes' : 'go'} out on the left. ` : ''}${full ? `The window has 3 letters: a match at ${left}.` : `The window has ${right - left + 1} ${right - left ? 'letters' : 'letter'}.`}`, right, full);
  });
  show(`Matches begin at ${found.join(', ')}. They may overlap.`);
  return frames;
};

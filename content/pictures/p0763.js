// Problem 763 on our own example: abcabdedh.
export default () => {
  const s = [...'abcabdedh'];
  const last = {};
  s.forEach((c, i) => { last[c] = i; });
  const sizes = [];
  const done = {};
  let [start, end] = [0, 0];
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'the text', items: s, index: true, pointers: i === undefined ? {} : { i, end }, marks: { ...done, ...marks } },
      { label: 'last place of each letter', items: s.map((c) => last[c]) },
      { label: 'lengths of the pieces', items: sizes.length ? [...sizes] : [''] },
    ],
  });
  show('First write down the last place of every letter.');
  s.forEach((c, i) => {
    const before = end;
    const fresh = i === start;
    end = Math.max(end, last[c]);
    const text = fresh ? `A new piece starts with ${c}. Its last place is ${last[c]}, so the piece reaches at least to ${end}.` : end > before ? `${c} comes again at ${last[c]}. Push the end to ${end}.` : `${c} has its last place at ${last[c]}. The end stays ${end}.`;
    if (i === end) {
      sizes.push(end - start + 1);
      for (let k = start; k <= end; k++) done[k] = 'found';
      show(`${fresh ? `${c} comes only here.` : `i has reached the end ${end}.`} Cut: the piece ${s.slice(start, end + 1).join('')} has the length ${end - start + 1}.`, i);
      start = i + 1;
    } else show(text, i, { [i]: 'on' });
  });
  show(`The pieces have the lengths ${sizes.join(', ')}.`);
  return frames;
};

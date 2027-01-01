// Problem 214 on our own example: abaxy becomes yxabaxy.
export default () => {
  const s = [...'abaxy'];
  const back = [...s].reverse();
  const both = [...s, '#', ...back];
  const border = [];
  for (let i = 0, k = 0; i < both.length; i++) {
    if (i) {
      while (k > 0 && both[i] !== both[k]) k = border[k - 1];
      if (both[i] === both[k]) k++;
    }
    border.push(k);
  }
  const keep = border.at(-1);
  const some = (from, to, mark) => Object.fromEntries(Array.from({ length: to - from }, (_, i) => [from + i, mark]));
  const text = { label: 'text', items: s };
  const frames = [
    { caption: 'Letters may only come in front. How much of the beginning can stay as it is?', rows: [text] },
    { caption: 'The longest palindrome from the first letter on. We find it with the text from behind.', rows: [text, { label: 'from behind', items: back }] },
    { caption: 'Write both in one row with a # between them. The beginning of the text stands at the end, from behind.', rows: [{ label: 'text # from behind', items: both, marks: { [s.length]: 'on' } }] },
  ];
  const table = (caption, upTo, marks) => frames.push({
    caption,
    rows: [
      { label: 'text # from behind', items: both, marks },
      { label: 'border: letters at both ends up to here', items: both.map((_, i) => (i <= upTo ? border[i] : '')), marks: { [upTo]: 'on' } },
    ],
  });
  table('The border table as in problem 1392. Up to the # no long piece has formed.', s.length, {});
  for (let i = s.length + 1; i < both.length; i++) {
    if (!border[i]) continue;
    table(`${both.slice(0, border[i]).join('')} stands at the front and at the end: ${border[i]}.`, i, { ...some(0, border[i], 'found'), ...some(i - border[i] + 1, i + 1, 'found') });
  }
  const add = back.slice(0, s.length - keep);
  frames.push(
    { caption: `So the first ${keep} letters are a palindrome. ${s.slice(keep).join('')} behind it needs partners.`, rows: [{ ...text, marks: { ...some(0, keep, 'found'), ...some(keep, s.length, 'on') } }] },
    { caption: `Turn ${s.slice(keep).join('')} round and put it in front: ${add.join('')}${s.join('')}.`, rows: [{ label: 'the answer', items: [...add, ...s], marks: { ...some(0, add.length, 'on'), ...some(add.length, add.length + keep, 'found'), ...some(add.length + keep, add.length + s.length, 'on') } }] },
  );
  return frames;
};

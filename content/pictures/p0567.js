// Problem 567 on our own example: is a rearrangement of "tea" in "cheats"?
export default () => {
  const small = 'tea';
  const text = [...'cheats'];
  const names = ['a', 'e', 't', 'other'];
  const want = [1, 1, 1, 0];
  const have = [0, 0, 0, 0];
  const box = (c) => (names.includes(c) ? names.indexOf(c) : 3);
  const frames = [];
  const show = (caption, i, good = false) => frames.push({
    caption,
    rows: [
      { label: 'text', items: text, window: [Math.max(0, i - small.length + 1), i] },
      { label: 'needed: a, e, t, all others', items: want },
      { label: 'in the window', items: [...have], marks: good ? { 0: 'found', 1: 'found', 2: 'found', 3: 'found' } : {} },
    ],
  });
  show(`Look for a stretch of ${small.length} letters with the same counts as "${small}".`, -1);
  for (let i = 0; i < text.length; i++) {
    have[box(text[i])]++;
    let told = `${text[i]} enters.`;
    if (i >= small.length) {
      have[box(text[i - small.length])]--;
      told = `${text[i]} enters and ${text[i - small.length]} leaves.`;
    }
    const same = want.every((n, j) => n === have[j]);
    show(`${told} ${same ? `The counts are the same: "${text.slice(i - small.length + 1, i + 1).join('')}" is a rearrangement. The answer is true.` : i + 1 < small.length ? 'The window is still too short.' : 'The counts differ.'}`, i, same);
    if (same) break;
  }
  return frames;
};

// Problem 424 on our own example: one letter may be changed.
export default () => {
  const text = [...'ABBCBAA'];
  const k = 1;
  const names = ['A', 'B', 'C'];
  const count = { A: 0, B: 0, C: 0 };
  let left = 0;
  let most = 0;
  let best = 0;
  const frames = [];
  const show = (caption, right) => frames.push({
    caption,
    rows: [
      { label: 'text', items: text, window: [left, right], pointers: right < 0 ? {} : { left, right } },
      { label: 'A, B and C in the window', items: names.map((c) => count[c]) },
    ],
  });
  show(`Find the longest stretch that becomes one letter when at most ${k} is changed.`, -1);
  text.forEach((c, right) => {
    count[c]++;
    most = Math.max(most, count[c]);
    const length = right - left + 1;
    if (length - most > k) {
      show(`${c} enters. Length ${length}, highest count ${most}: ${length - most} letters would have to change, too many.`, right);
      const out = text[left];
      count[out]--;
      left++;
      show(`So ${out} leaves on the left. The window keeps its length ${right - left + 1}.`, right);
    } else {
      const grown = length > best;
      best = Math.max(best, length);
      show(`${c} enters. Length ${length}, highest count ${most}: ${length - most} to change, fine.${grown ? ` Best so far: ${best}.` : ''}`, right);
    }
  });
  show(`The longest stretch has ${best} letters: BBCB, with C changed to B.`, text.length - 1);
  return frames;
};

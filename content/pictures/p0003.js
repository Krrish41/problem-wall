// Problem 3 on our own example: the word "abbac".
export default () => {
  const text = [...'abbac'];
  const after = {};
  const names = [...new Set(text)].sort();
  let left = 0;
  let best = 0;
  const frames = [];
  const show = (caption, right, mark) => frames.push({
    caption,
    rows: [
      { label: 'text', items: text, index: true, window: [left, right], pointers: right < 0 ? {} : { left, right } },
      { label: 'letters', items: names, marks: mark === undefined ? {} : { [names.indexOf(mark)]: 'on' } },
      { label: 'place after the last one', items: names.map((c) => after[c] ?? 0) },
    ],
  });
  show('Find the longest stretch without a repeated letter. No letter has come yet.', -1);
  text.forEach((c, right) => {
    const place = after[c] ?? 0;
    const old = left;
    left = Math.max(left, place);
    after[c] = right + 1;
    best = Math.max(best, right - left + 1);
    const why = place > old ? `${c} is in the window already: left jumps to ${place}.`
      : place ? `${c} came before, but left of the window. left stays at ${left}.`
        : `${c} is new.`;
    show(`${why} The length is ${right - left + 1}, the best so far ${best}.`, right, c);
  });
  show(`The answer is ${best}.`, text.length - 1);
  return frames;
};

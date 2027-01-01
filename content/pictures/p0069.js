// Problem 69 on our own example: the root of 10, rounded down.
export default () => {
  const x = 10;
  let lo = 1;
  let hi = x;
  const guesses = Array.from({ length: x }, (_, i) => i + 1);
  const frames = [];
  const show = (caption, mid, done) => {
    const marks = {};
    guesses.forEach((g, i) => { if (g < lo || g > hi) marks[i] = 'out'; });
    if (mid) marks[mid - 1] = 'on';
    if (done) marks[hi - 1] = 'found';
    const pointers = mid ? { lo: lo - 1, mid: mid - 1, hi: hi - 1 } : done ? { hi: hi - 1, lo: lo - 1 } : { lo: lo - 1, hi: hi - 1 };
    frames.push({ caption, rows: [{ label: 'possible roots', items: guesses, marks, pointers }] });
  };
  show(`Which is the last number whose square is at most ${x}?`);
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const quotient = Math.floor(x / mid);
    const fits = mid <= quotient;
    show(`${x} / ${mid} is ${quotient}. ${mid} is ${fits ? 'not larger, so it fits: look further right' : 'larger, so it is too much: look further left'}.`, mid);
    if (fits) lo = mid + 1;
    else hi = mid - 1;
  }
  show(`lo has passed hi. The last number that fits is hi = ${hi}.`, undefined, true);
  return frames;
};

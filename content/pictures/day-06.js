// Lesson 6, the worked example: cut ribbons into at least five pieces of one length.
export default () => {
  const ribbons = [9, 7, 5];
  const k = 5;
  let lo = 0;
  let hi = Math.max(...ribbons);
  const lengths = Array.from({ length: hi }, (_, i) => i + 1);
  const frames = [];
  const show = (caption, mid, pieces, done) => {
    const marks = {};
    lengths.forEach((l, i) => { if (l < lo || l > hi) marks[i] = 'out'; });
    if (mid) marks[mid - 1] = 'on';
    if (done) marks[lo - 1] = 'found';
    const pointers = { ...(lo > 0 && { lo: lo - 1 }), ...(mid && { mid: mid - 1 }), hi: hi - 1 };
    frames.push({
      caption,
      rows: [
        { label: 'ribbons', items: ribbons },
        { label: 'pieces from each ribbon', items: pieces ?? ribbons.map(() => '') },
        { label: 'lengths we could choose', items: lengths, marks, pointers },
      ],
    });
  };
  show(`We need at least ${k} pieces of one length. Which is the largest length that works?`);
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo + 1) / 2);
    const pieces = ribbons.map((r) => Math.floor(r / mid));
    const all = pieces.reduce((a, b) => a + b);
    show(`Length ${mid} gives ${pieces.join(' + ')} = ${all} pieces. ${all >= k ? `It works, so lo = ${mid}.` : `Too few, so hi = ${mid - 1}.`}`, mid, pieces);
    if (all >= k) lo = mid;
    else hi = mid - 1;
  }
  show(`lo and hi meet: ${lo} is the largest length that works.`, undefined, ribbons.map((r) => Math.floor(r / lo)), true);
  return frames;
};

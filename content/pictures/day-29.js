// The worked example of day 29: the missing ticket.
export default () => {
  const box = [4, 1, 6, 2, 5];
  const frames = [];
  let left = 0;
  const bits = (v) => [v >> 2 & 1, v >> 1 & 1, v & 1];
  const show = (caption, i, flipped = 0) => frames.push({
    caption,
    rows: [
      { label: 'tickets in the box', items: box, marks: i === undefined ? {} : Object.fromEntries(box.flatMap((_, k) => (k === i ? [[k, 'on']] : k < i ? [[k, 'out']] : []))) },
      { label: 'the xor so far in bits: 4, 2, 1', items: bits(left), marks: Object.fromEntries(bits(flipped).flatMap((b, k) => (b ? [[k, 'on']] : []))) },
      { label: 'and as a number', items: [left], marks: i === box.length ? { 0: 'found' } : {} },
    ],
  });
  show('Tickets 1 to 6, and one is missing. Equal numbers cancel out with xor.');
  for (let t = 1; t <= 6; t++) left ^= t;
  show('First the xor of all numbers from 1 to 6: that is 7.', undefined);
  box.forEach((t, i) => {
    const old = left;
    left ^= t;
    show(`${old} ^ ${t} = ${left}. ${t} has the bits ${bits(t).join('')}, and exactly these bits turn over.`, i, t);
  });
  show('Each ticket in the box came twice and is gone. 3 is left, so ticket 3 is missing.', box.length);
  return frames;
};

// The worked example of day 25: a bag of 7 kg, each thing once.
export default () => {
  const things = [['tent', 3, 4], ['stove', 4, 5], ['camera', 2, 3]];
  const best = Array(8).fill(0);
  const frames = [];
  const show = (caption, thing, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'kg of the tent, the stove and the camera', items: things.map((t) => t[1]), marks: thing === undefined ? {} : { [thing]: 'on' } },
      { label: 'their values', items: things.map((t) => t[2]), marks: thing === undefined ? {} : { [thing]: 'on' } },
      { label: 'best value for a bag of 0 to 7 kg', items: [...best], index: true, marks },
    ],
  });
  show('No thing is in the bag yet, so every box is 0.');
  things.forEach(([name, kg, value], i) => {
    for (let w = 7; w >= kg; w--) {
      const old = best[w];
      const now = best[w - kg] + value;
      const say = `${name}, bag of ${w} kg: ${best[w - kg]} from the box for ${w} - ${kg}, plus ${value} makes ${now}.`;
      best[w] = Math.max(old, now);
      if (w === 7 || (i === 2 && w >= 5)) show(say + (now <= old ? ` ${old} is better, so it stays.` : ''), i, { [w - kg]: 'on', [w]: 'found' });
    }
    show(`The ${name} is done for all weights, always from large to small.`, i);
  });
  show('The bag of 7 kg is worth 9: the tent and the stove, 3 + 4 kg.', undefined, { 7: 'found' });
  return frames;
};

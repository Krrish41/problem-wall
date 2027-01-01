// Problem 940 on our own example: noon.
export default () => {
  const word = [...'noon'];
  const end = { n: [], o: [] };
  const frames = [];
  const show = (caption, i, letter) => frames.push({
    caption,
    rows: [
      { label: 'word', items: word, marks: i === undefined ? {} : { [i]: 'on' } },
      ...['n', 'o'].map((c) => ({ label: `end with ${c}: ${end[c].length}`, items: end[c].length ? [...end[c]] : [''], marks: c === letter ? Object.fromEntries(end[c].map((_, p) => [p, 'found'])) : {} })),
    ],
  });
  show('Put the subsequences into groups by their last letter. The program keeps only the counts.');
  word.forEach((c, i) => {
    const old = end[c].length;
    const [n, o] = [end.n.length, end.o.length];
    end[c] = [c, ...[...end.n, ...end.o].map((t) => t + c)];
    show(i ? `${c}: alone, or at the end of ${n + o === 1 ? 'the one' : `all ${n + o}`} so far: 1 + ${n} + ${o} = ${end[c].length}.${old ? ` This replaces the old ${old}, because they are all in it.` : ''}` : `${c}: only the letter alone.`, i, c);
  });
  show(`${end.n.length} + ${end.o.length} = ${end.n.length + end.o.length} different subsequences.`);
  return frames;
};

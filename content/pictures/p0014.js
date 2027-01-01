// Problem 14 on our own example: three words, compared column by column.
export default () => {
  const words = ['train', 'trail', 'tram'];
  const first = words[0];
  const frames = [];
  const show = (caption, marks = {}) => frames.push({
    caption,
    grid: { label: 'one word per line', cells: words.map((w) => [...w.padEnd(5)]), marks },
  });
  const columns = (upTo) => {
    const marks = {};
    for (let c = 0; c < upTo; c++) words.forEach((_, r) => { marks[`${r},${c}`] = 'found'; });
    return marks;
  };
  show('Compare the words column by column, from the left.');
  for (let i = 0; i < first.length; i++) {
    const odd = words.findIndex((w) => w[i] !== first[i]);
    if (odd >= 0) {
      show(`Column ${i}: "${words[odd]}" has ${words[odd][i] ?? 'no letter'}, not ${first[i]}. Stop here.`, { ...columns(i), [`0,${i}`]: 'on', [`${odd},${i}`]: 'on' });
      show(`The answer is what came before: "${first.slice(0, i)}".`, columns(i));
      break;
    }
    show(`Column ${i}: all words have ${first[i]}.`, columns(i + 1));
  }
  return frames;
};

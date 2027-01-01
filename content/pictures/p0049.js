// Problem 49 on our own example: five words, three groups.
export default () => {
  const words = ['stop', 'pool', 'tops', 'loop', 'note'];
  const groups = new Map();
  const frames = [];
  const show = (caption, i, key) => frames.push({
    caption,
    rows: [
      { label: 'words', items: words, marks: i === undefined ? {} : { [i]: 'on' } },
      ...[...groups].map(([k, list]) => ({ label: `key ${k}`, items: [...list], marks: k === key ? { [list.length - 1]: 'found' } : {} })),
    ],
  });
  show('Words with the same letters belong together. The sorted letters are the key.');
  words.forEach((word, i) => {
    const key = [...word].sort().join('');
    const known = groups.has(key);
    if (!known) groups.set(key, []);
    groups.get(key).push(word);
    show(known ? `${word} sorted is ${key}. This key is there already, so ${word} joins its group.` : `${word} sorted is ${key}. This key is new, so a new group starts.`, i, key);
  });
  show(`${groups.size} keys, so ${groups.size} groups.`);
  return frames;
};

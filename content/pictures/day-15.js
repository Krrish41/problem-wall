// The worked example of day 15: pairs with a[j] - a[i] = j - i.
export default () => {
  const a = [4, 2, 6, 4, 8, 7];
  const keys = a.map((x, i) => x - i);
  const seen = new Map();
  let pairs = 0;
  const frames = [];
  const show = (caption, i, known = false) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: a, index: true, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'key: the number minus its place', items: keys.map((k, p) => (i === undefined || p <= i ? k : '')), marks: i === undefined ? {} : Object.fromEntries(keys.flatMap((k, p) => (p < i && k === keys[i] ? [[p, 'found']] : p === i ? [[p, 'on']] : []))) },
      { label: 'map: key', items: seen.size ? [...seen.keys()] : [''], marks: known ? { [[...seen.keys()].indexOf(keys[i])]: 'found' } : {} },
      { label: 'map: how often', items: seen.size ? [...seen.values()] : [''], marks: known ? { [[...seen.keys()].indexOf(keys[i])]: 'found' } : {} },
    ],
  });
  frames.push({ caption: 'Count the pairs in which the numbers grow exactly as much as the places.', rows: [{ label: 'numbers', items: a, index: true }] });
  a.forEach((x, i) => {
    const before = seen.get(keys[i]) ?? 0;
    pairs += before;
    seen.set(keys[i], before + 1);
    show(before
      ? `Key ${x} - ${i} = ${keys[i]}. It was seen ${before === 1 ? 'once' : `${before} times`}, so ${before} new ${before === 1 ? 'pair' : 'pairs'}. Pairs so far: ${pairs}.`
      : `Key ${x} - ${i} = ${keys[i]}. It is new, so there is no pair yet.`, i, true);
  });
  show(`${pairs} pairs, found in one pass.`);
  return frames;
};

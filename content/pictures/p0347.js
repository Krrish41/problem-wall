// Problem 347 on our own example: the two most frequent values.
export default () => {
  const nums = [5, 3, 5, 8, 3, 5, 8, 8, 8, 1];
  const k = 2;
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  const values = [...count.keys()];
  const heap = [];
  const frames = [];
  const show = (caption, at) => frames.push({
    caption,
    rows: [
      { label: 'values', items: values, marks: at === undefined ? {} : { [at]: 'on' } },
      { label: 'how often', items: values.map((v) => count.get(v)), marks: at === undefined ? {} : { [at]: 'on' } },
      { label: 'heap, the least frequent on the left', items: heap.length ? [...heap] : [''], marks: heap.length === k ? { 0: 'found', 1: 'found' } : {} },
    ],
  });
  frames.push({ caption: 'First count how often each value comes.', rows: [{ label: 'numbers', items: nums }] });
  show(`There are ${values.length} different values. Keep the ${k} most frequent in a heap.`);
  values.forEach((v, i) => {
    heap.push(v);
    heap.sort((a, b) => count.get(a) - count.get(b));
    if (heap.length <= k) {
      show(`Put ${v} in. It comes ${count.get(v)} times.`, i);
      return;
    }
    const out = heap.shift();
    show(out === v ? `Put ${v} in. With ${count.get(v)} it is the least frequent, so it leaves again.` : `Put ${v} in. The least frequent, ${out} with ${count.get(out)}, leaves.`, i);
  });
  show(`The answer is ${heap.join(' and ')}.`);
  return frames;
};

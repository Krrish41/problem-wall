// Problem 703 on our own example: always the third largest.
export default () => {
  const k = 3;
  const start = [6, 3, 8];
  const more = [5, 9, 4, 7];
  const all = [...start, ...more];
  const heap = [];
  const frames = [];
  const show = (caption, i, mark) => frames.push({
    caption,
    rows: [{ label: 'numbers in the order they arrive', items: all, marks: { ...Object.fromEntries(all.map((_, j) => [j, j > i ? 'out' : ''])), [i]: 'on' } }],
    tree: {
      nodes: heap.map((v, j) => ({ id: j, text: String(v), x: [1, 0, 2][j], y: j ? 1 : 0, mark: j === 0 ? 'found' : v === mark ? 'on' : '' })),
      edges: heap.slice(1).map((_, j) => [0, j + 1]),
    },
  });
  for (const x of start) heap.push(x);
  heap.sort((a, b) => a - b);      // a sorted array is a valid min-heap
  show(`At the start ${start.join(', ')} go in. The smallest is on top: ${heap[0]} is the third largest.`, start.length - 1);
  more.forEach((x, n) => {
    heap.push(x);
    heap.sort((a, b) => a - b);
    const out = heap.shift();
    show(out === x
      ? `add(${x}): ${x} is the smallest of four, so it leaves at once. The answer is still ${heap[0]}.`
      : `add(${x}): the smallest of four, ${out}, leaves. The answer is ${heap[0]}.`, start.length + n, x);
  });
  return frames;
};

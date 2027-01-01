// Problem 215 on our own example: the second largest of 7, 2, 9, 4, 9, 5.
export default () => {
  const nums = [7, 2, 9, 4, 9, 5];
  const k = 2;
  const heap = [];
  const frames = [];
  const show = (caption, i) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'heap, the smallest on the left', items: heap.length ? [...heap] : [''], marks: heap.length === k ? { 0: 'found' } : {} },
    ],
  });
  show(`Keep the ${k} largest numbers in a heap with the smallest on top.`);
  nums.forEach((x, i) => {
    heap.push(x);
    heap.sort((a, b) => a - b);
    if (heap.length <= k) {
      show(`Put ${x} in.`, i);
      return;
    }
    const out = heap.shift();
    show(out === x ? `Put ${x} in. It is the smallest of three, so it leaves again.` : `Put ${x} in. The smallest of three, ${out}, leaves.`, i);
  });
  show(`The top is ${heap[0]}, the second largest. The 9 is there twice, and both count.`);
  return frames;
};

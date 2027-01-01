// Problem 973 on our own example: the two points closest to the origin.
export default () => {
  const points = [[2, 3], [-2, 2], [4, 1], [-1, -1], [3, -2]];
  const k = 2;
  const far = ([x, y]) => x * x + y * y;
  const name = ([x, y]) => `(${x}, ${y})`;
  let heap = [];
  const frames = [];
  const show = (caption, at) => {
    const top = heap.length === k ? far(heap[0]) : 0;
    frames.push({
      caption,
      plane: {
        range: [-3, -3, 5, 4],
        circles: top ? [{ x: 0, y: 0, r: Math.sqrt(top) }] : [],
        points: points.map((p, i) => ({
          x: p[0], y: p[1], text: String(far(p)),
          mark: i === at ? 'on' : heap.includes(p) ? 'found' : i < at ? 'out' : '',
        })),
      },
    });
  };
  show(`Find the ${k} closest points. Each number is x² + y², the square of the distance.`, -1);
  points.forEach((p, i) => {
    if (heap.length < k) {
      heap = [...heap, p].sort((a, b) => far(b) - far(a));
      show(heap.length < k ? `${name(p)} goes into the heap.` : `${name(p)} too. The heap is full, and the circle goes through its farthest point.`, i);
    } else if (far(p) < far(heap[0])) {
      const out = heap[0];
      show(`${name(p)} lies inside the circle: ${far(p)} is less than ${far(out)}.`, i);
      heap = [...heap.slice(1), p].sort((a, b) => far(b) - far(a));
      show(`${name(out)} leaves and ${name(p)} comes in. The circle shrinks.`, i);
    } else {
      show(`${name(p)} lies outside the circle: ${far(p)} is more than ${far(heap[0])}. It leaves at once.`, i);
    }
  });
  show(`The answer is ${heap.map(name).join(' and ')}, in any order.`, points.length);
  return frames;
};

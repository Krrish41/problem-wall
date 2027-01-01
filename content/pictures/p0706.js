// Problem 706 on our own example, with only five buckets.
export default () => {
  const size = 5;
  const buckets = Array.from({ length: size }, () => []);
  const frames = [];
  const show = (caption, bucket, node) => {
    const nodes = [];
    const edges = [];
    for (let b = 0; b < size; b++) {
      nodes.push({ id: `b${b}`, x: 0, y: b * 0.72, text: String(b), mark: b === bucket ? 'on' : 'out' });
      buckets[b].forEach(([key, value], i) => {
        nodes.push({ id: `k${key}`, x: 1.3 + i * 1.3, y: b * 0.72, text: `${key}:${value}`, mark: key === node ? 'found' : '' });
        edges.push([nodes.length - 2, nodes.length - 1]);
      });
    }
    frames.push({ caption, tree: { arrows: true, nodes, edges } });
  };
  show('Five buckets, numbered 0 to 4. The bucket of a key is key % 5.');
  const put = (key, value) => {
    const b = key % size;
    const old = buckets[b].find((n) => n[0] === key);
    const many = buckets[b].length;
    if (old) old[1] = value;
    else buckets[b].unshift([key, value]);
    show(`put(${key}, ${value}): ${key} % 5 = ${b}. ${old ? `${key} is in the list already, so change its value.` : many ? 'The bucket holds another key, so put the new node in front.' : 'The bucket is empty.'}`, b, key);
  };
  put(12, 7);
  put(4, 1);
  put(22, 3);
  put(12, 9);
  show('get(22): bucket 2, and the first node has the key 22. Return 3.', 2, 22);
  show('get(7): bucket 2 as well, but no node has the key 7. Return -1.', 2);
  buckets[2] = buckets[2].filter((n) => n[0] !== 22);
  show('remove(22): the node is left out, and the bucket points to the next one.', 2, 12);
  return frames;
};

// Problem 109 on our own example: six nodes.
export default () => {
  const values = [2, 4, 7, 8, 11, 13];
  const place = { 8: [2, 0], 4: [1, 1], 13: [3.2, 1], 2: [0.5, 2], 7: [1.5, 2], 11: [2.7, 2] };
  const nodes = [];
  const edges = [];
  const frames = [];
  const show = (caption, { from, end, pointers, root } = {}) => frames.push({
    caption,
    tree: { edges: edges.map(([a, b]) => [values.indexOf(a), values.indexOf(b)]), nodes: values.map((v) => ({ id: v, x: place[v][0], y: place[v][1], text: nodes.includes(v) ? String(v) : '', mark: v === root ? 'found' : nodes.includes(v) ? '' : 'out' })) },
    rows: [{
      label: 'the sorted list', items: values, links: true, pointers,
      marks: from === undefined ? {} : Object.fromEntries(values.map((v, i) => [i, v === root ? 'found' : i >= from && i < end ? 'on' : 'out'])),
    }],
  });
  const build = (from, end, parent, side) => {
    if (from === end) return;
    let slow = from;
    let fast = from;
    const first = parent === undefined;
    const points = () => (slow === fast ? { 'slow, fast': slow } : fast < values.length ? { slow, fast } : { slow });
    if (first) show('slow takes one step and fast takes two.', { from, end, pointers: points() });
    while (fast < end && fast + 1 < end) {
      slow++;
      fast += 2;
      if (first) show(fast < end ? `slow is at ${values[slow]}, fast at ${values[fast]}.` : `fast has reached the end. slow is at ${values[slow]}, the middle.`, { from, end, pointers: points() });
    }
    const root = values[slow];
    nodes.push(root);
    if (!first) edges.push([parent, root]);
    show(first ? `${root} is the root. Before it lie the smaller values, after it the larger ones.`
      : end - from === 1 ? `Only ${root} is left here. It goes to the ${side} of ${parent}.`
        : `The part with ${values.slice(from, end).join(', ')}: its middle is ${root}. It goes to the ${side} of ${parent}.`, { from, end, pointers: { slow }, root });
    build(from, slow, root, 'left');
    build(slow + 1, end, root, 'right');
  };
  build(0, values.length);
  show('All nodes are in the tree, and at no node does one side reach deeper by more than one level.');
  return frames;
};

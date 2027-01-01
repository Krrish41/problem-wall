// Problem 57 on our own example: put 4 to 7 into a sorted list.
export default () => {
  const list = [[0, 1], [3, 4], [6, 8], [10, 12]];
  let [from, to] = [4, 7];
  const out = [];
  const marks = list.map(() => '');
  const frames = [];
  const show = (caption, added = false) => frames.push({
    caption,
    spans: {
      label: 'answer, new interval, sorted list',
      range: [0, 12],
      spans: [
        ...out.map(([a, b]) => ({ from: a, to: b, lane: 0, mark: 'found' })),
        ...(added ? [] : [{ from, to, lane: 1, mark: 'on' }]),
        ...list.map(([a, b], i) => ({ from: a, to: b, lane: 2, mark: marks[i] })),
      ],
    },
  });
  show(`Put ${from} to ${to} into the list. The answer will grow in the top line.`);
  let i = 0;
  while (i < list.length && list[i][1] < from) {
    out.push(list[i]);
    marks[i] = 'out';
    show(`${list[i][0]} to ${list[i][1]} ends before ${from}: copy it.`);
    i++;
  }
  while (i < list.length && list[i][0] <= to) {
    const [a, b] = list[i];
    marks[i] = 'on';
    show(`${a} to ${b} starts at ${a}, not later than ${to}: the two touch.`);
    from = Math.min(from, a);
    to = Math.max(to, b);
    marks[i] = 'out';
    show(`Join them. The new interval is now ${from} to ${to}.`);
    i++;
  }
  out.push([from, to]);
  show(i < list.length ? `${list[i][0]} to ${list[i][1]} starts after ${to}. So ${from} to ${to} is finished: add it.` : `The list ends. Add ${from} to ${to}.`, true);
  while (i < list.length) {
    out.push(list[i]);
    marks[i] = 'out';
    show(`Copy ${list[i][0]} to ${list[i][1]}. Nothing after it can overlap.`, true);
    i++;
  }
  return frames;
};

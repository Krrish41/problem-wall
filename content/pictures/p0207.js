// Problem 207 on our own example: a depth first search that finds a loop.
export default () => {
  const places = [[0, 0], [1.4, 0], [2.2, 1.4], [3, 0], [4.8, 0], [3.9, 1.4]];
  const needs = [[1, 2], [2], [], [1, 4], [5], [3]];
  const state = places.map(() => 'new');
  const marks = { new: '', 'on the path': 'on', done: 'found' };
  const frames = [];
  const show = (caption) => frames.push({
    caption,
    tree: {
      arrows: true,
      nodes: places.map(([x, y], i) => ({ id: i, x, y, text: String(i), under: state[i] === 'on the path' ? 'path' : state[i], mark: marks[state[i]] })),
      edges: needs.flatMap((list, from) => list.map((to) => [from, to])),
    },
  });
  const visit = (course, from) => {
    if (state[course] === 'on the path') {
      show(`${from} needs ${course}, and ${course} is still on our path: a loop. Not all courses can be finished.`);
      return true;
    }
    if (state[course] === 'done') {
      show(`${from} needs ${course}, which is done already. That is no loop.`);
      return false;
    }
    state[course] = 'on the path';
    show(from === undefined ? `Start at ${course}. It is now on our path.` : `${from} needs ${course}: go there.`);
    for (const other of needs[course]) if (visit(other, course)) return true;
    state[course] = 'done';
    show(`Nothing is left to check behind ${course}. It is done.`);
    return false;
  };
  show('An arrow goes from a course to one that it needs. Is there a loop?');
  for (let i = 0; i < places.length; i++) {
    if (state[i] === 'new' && visit(i)) break;
  }
  return frames;
};

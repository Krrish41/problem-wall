// Problem 232 on our own example: push 4, push 7, pop, push 9, pop, pop.
export default () => {
  const input = [];
  const output = [];
  const back = [];
  const frames = [];
  const box = (items) => (items.length ? [...items] : ['']);
  const show = (caption, marks = [{}, {}, {}]) => frames.push({
    caption,
    rows: [
      { label: 'in, the top on the right', items: box(input), marks: marks[0] },
      { label: 'out, the top on the right', items: box(output), marks: marks[1] },
      { label: 'given back', items: box(back), marks: marks[2] },
    ],
  });
  show('Two stacks: new elements go into "in", old ones leave from "out".');
  for (const step of [4, 7, 'pop', 9, 'pop', 'pop']) {
    if (step !== 'pop') {
      input.push(step);
      show(`push ${step}: it goes into "in".`, [{ [input.length - 1]: 'on' }, {}, {}]);
      continue;
    }
    const empty = !output.length;
    if (empty) {
      while (input.length) output.push(input.pop());
      show(`pop: "out" is empty, so pour "in" into it. Now ${output.at(-1)}, the oldest, lies on top.`, [{}, { [output.length - 1]: 'on' }, {}]);
    }
    back.push(output.pop());
    const wait = input.length ? ` ${input.join(' and ')} can wait in "in".` : '';
    show(empty ? `Take ${back.at(-1)} from the top of "out".` : `pop: "out" isn't empty, so take ${back.at(-1)} at once.${wait}`, [{}, {}, { [back.length - 1]: 'found' }]);
  }
  show(`They came out as ${back.join(', ')}, in the order in which they went in.`);
  return frames;
};

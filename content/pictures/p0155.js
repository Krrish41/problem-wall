// Problem 155 on our own example: every value remembers the minimum below it.
export default () => {
  const stack = [];
  const frames = [];
  const show = (caption, mark = 'on') => {
    const top = stack.length - 1;
    frames.push({
      caption,
      rows: [
        { label: 'values, the top on the right', items: stack.length ? stack.map(([v]) => v) : [''], marks: { [top]: mark } },
        { label: 'smallest up to here', items: stack.length ? stack.map(([, m]) => m) : [''], marks: { [top]: 'found' } },
      ],
    });
  };
  show('The stack is empty. Every value will get its own minimum.');
  for (const step of [5, 2, 4, 1, 'pop', 'pop', 'pop']) {
    if (step === 'pop') {
      const [gone] = stack.pop();
      show(`Pop ${gone}. Now ${stack.at(-1)[0]} is on top, and beside it stands the minimum: ${stack.at(-1)[1]}.`);
    } else {
      const before = stack.at(-1)?.[1];
      stack.push([step, Math.min(step, before ?? step)]);
      show(before === undefined
        ? `Push ${step}. It is alone, so it is the smallest.`
        : `Push ${step}. The smaller of ${step} and ${before} is ${stack.at(-1)[1]}: write it beside ${step}.`);
    }
  }
  return frames;
};

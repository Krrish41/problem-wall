// Problem 496 on our own example: the next larger number for 5, 2 and 7.
export default () => {
  const small = [5, 2, 7];
  const large = [5, 2, 3, 7, 1];
  const next = {};
  const waiting = [];
  const frames = [];
  const show = (caption, i, answers = ['', '', '']) => frames.push({
    caption,
    rows: [
      { label: 'the large array', items: large, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'still waiting, the top on the right', items: waiting.length ? [...waiting] : [''] },
      { label: 'next larger one for 5, 2 and 7', items: answers, marks: answers[0] === '' ? {} : { 0: 'found', 1: 'found', 2: 'found' } },
    ],
  });
  show('Go through the large array. Every number waits on the stack until a larger one comes.');
  large.forEach((x, i) => {
    const gone = [];
    while (waiting.length && waiting.at(-1) < x) {
      const y = waiting.pop();
      next[y] = x;
      gone.push(y);
    }
    waiting.push(x);
    show(gone.length
      ? `${x} is larger than ${gone.join(' and ')}: note ${gone.map((y) => `${y} → ${x}`).join(', ')}. Then ${x} waits.`
      : `${i ? `${x} is smaller than ${waiting.at(-2)}, so it has to wait as well.` : `${x} is the first and waits.`}`, i);
  });
  show(`${waiting.join(' and ')} never found a larger one. Now look up the small array.`, undefined, small.map((x) => next[x] ?? -1));
  return frames;
};

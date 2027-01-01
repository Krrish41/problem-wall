// Problem 946 on our own example: pushed 3 1 4 5 2, popped 1 4 3 2 5.
export default () => {
  const pushed = [3, 1, 4, 5, 2];
  const popped = [1, 4, 3, 2, 5];
  const stack = [];
  let next = 0;
  const frames = [];
  const show = (caption, i) => frames.push({
    caption,
    rows: [
      { label: 'pushed', items: pushed, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'stack, the top on the right', items: stack.length ? [...stack] : [''] },
      { label: 'popped', items: popped, marks: Object.fromEntries(popped.slice(0, next).map((_, p) => [p, 'found'])), pointers: next < popped.length ? { next } : {} },
    ],
  });
  show('Push one number after the other. Pop as soon as the top is the next one that shall come out.');
  pushed.forEach((x, i) => {
    stack.push(x);
    show(`Push ${x}. ${x === popped[next] ? `${popped[next]} shall come out next, and it is on top.` : `${popped[next]} shall come out next, so nothing can be popped.`}`, i);
    while (stack.length && stack.at(-1) === popped[next]) {
      stack.pop();
      next++;
      show(`Pop ${popped[next - 1]}. ${next === popped.length ? 'That was the last one.' : stack.length ? (stack.at(-1) === popped[next] ? `Now ${popped[next]} is on top, and it is the next one.` : `On top is ${stack.at(-1)}, but ${popped[next]} is wanted.`) : 'The stack is empty.'}`, i);
    }
  });
  show('The stack is empty at the end, so this order is possible.');
  return frames;
};

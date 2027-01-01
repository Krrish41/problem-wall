// Problem 150 on our own example: 20 7 2 - / 3 *, which is 20 / (7 - 2) * 3.
export default () => {
  const tokens = ['20', '7', '2', '-', '/', '3', '*'];
  const stack = [];
  const frames = [];
  const show = (caption, i, mark = 'on') => frames.push({
    caption,
    rows: [
      { label: 'tokens', items: tokens, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'stack, the top on the right', items: stack.length ? [...stack] : [''], marks: stack.length && i !== undefined ? { [stack.length - 1]: mark } : {} },
    ],
  });
  show('Read from left to right. Numbers wait on the stack.');
  tokens.forEach((token, i) => {
    if (!'+-*/'.includes(token)) {
      stack.push(Number(token));
      show(`${token} is a number: push it.`, i);
      return;
    }
    const right = stack.pop();
    const left = stack.pop();
    stack.push({ '+': left + right, '-': left - right, '*': left * right, '/': Math.trunc(left / right) }[token]);
    show(`${token} takes the top two. ${right} comes off first and is the right one: ${left} ${token} ${right} = ${stack.at(-1)}. Push the result.`, i, 'found');
  });
  show(`One value is left: ${stack[0]}.`);
  return frames;
};

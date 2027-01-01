// Problem 32 on our own example: ())(())(
export default () => {
  const text = [...'())(())('];
  const stack = [-1];
  let best = 0;
  const frames = [];
  const show = (caption, i, window, mark = 'on') => frames.push({
    caption,
    rows: [
      { label: 'text', items: text, index: true, marks: i === undefined ? {} : { [i]: mark }, ...(window ? { window } : {}) },
      { label: 'stack of indices, the top on the right', items: [...stack] },
    ],
  });
  show('The stack starts with -1, the border before the text.');
  text.forEach((c, i) => {
    if (c === '(') {
      stack.push(i);
      show(`An opening bracket: push its index ${i}.`, i);
      return;
    }
    const gone = stack.pop();
    if (!stack.length) {
      stack.push(i);
      show(`A closing bracket: pop ${gone}. The stack is empty, so this bracket has no partner. ${i} is the new border.`, i, undefined, 'out');
      return;
    }
    const top = stack.at(-1);
    best = Math.max(best, i - top);
    show(`A closing bracket: pop ${gone}. The top is ${top} now, so the length is ${i} - ${top < 0 ? '(-1)' : top} = ${i - top}. Best so far: ${best}.`, i, [top + 1, i], 'found');
  });
  show(`The longest valid stretch has ${best} brackets.`, undefined, [3, 6]);
  return frames;
};

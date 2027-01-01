// Problem 20 on our own example: {[()]()}.
export default () => {
  const s = [...'{[()]()}'];
  const close = { '(': ')', '[': ']', '{': '}' };
  const open = [];
  const frames = [];
  const show = (caption, i) => frames.push({
    caption,
    rows: [
      { label: 'the text', items: s, marks: i === undefined ? {} : { [i]: 'on' } },
      // The top of the stack is on the right. An empty place keeps the row standing.
      { label: 'expected, top on the right', items: open.length ? [...open] : [''] },
    ],
  });
  show('Eight brackets. Nothing is open yet, so the stack is empty.');
  s.forEach((c, i) => {
    if (close[c]) {
      open.push(close[c]);
      show(`${c} opens: push ${close[c]}, the sign that has to close it.`, i);
    } else {
      open.pop();
      show(`${c} closes and is the top of the stack: pop it.`, i);
    }
  });
  show('The stack is empty at the end, so every bracket was closed in the right order.');
  return frames;
};

// Problem 1249 on our own example: find the brackets without a partner.
export default () => {
  const text = [...'x(y)z)(w'];
  const marks = {};
  const open = [];
  const frames = [];
  const show = (caption, i) => frames.push({
    caption,
    rows: [
      { label: 'text', items: text, index: true, marks: { ...marks, ...(i === undefined ? {} : { [i]: marks[i] ?? 'on' }) }, pointers: i === undefined ? {} : { i } },
      { label: 'stack: positions of open brackets', items: open.length ? [...open] : [''] },
    ],
  });
  show('Go from left to right and keep the positions of the open brackets on a stack.');
  text.forEach((c, i) => {
    if (c === '(') {
      open.push(i);
      show(`An opening bracket: put its position ${i} on the stack.`, i);
    } else if (c === ')' && open.length) {
      const partner = open.pop();
      marks[i] = marks[partner] = 'found';
      show(`A closing bracket: it belongs to the one at ${partner}. Both stay.`, i);
    } else if (c === ')') {
      marks[i] = 'out';
      show('A closing bracket, but nothing is open. It has to go.', i);
    } else show(`${c} is a letter. Nothing to do.`, i);
  });
  const left = [...open];
  for (const i of left) marks[i] = 'out';
  show(`The end. Position ${left.join(' and ')} is still on the stack: it was never closed and has to go.`);
  show(`What is left: ${text.filter((_, i) => marks[i] !== 'out').join('')}`);
  return frames;
};

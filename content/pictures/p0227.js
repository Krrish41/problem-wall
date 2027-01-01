// Problem 227 on our own example: 7+3*4-9/2.
export default () => {
  const text = [...'7+3*4-9/2'];
  const terms = [];
  let op = '+';
  const frames = [];
  const show = (caption, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'text', items: text, marks },
      { label: 'stack of terms', items: terms.length ? [...terms] : [''], marks: terms.length ? { [terms.length - 1]: 'found' } : {} },
    ],
  });
  show('The operator before a number decides what happens to it. Before the first one we think of a plus.');
  text.forEach((c, i) => {
    if (!/\d/.test(c)) return;
    const n = Number(c);
    const marks = { [i]: 'on', ...(i && { [i - 1]: 'on' }) };
    if (op === '+') { terms.push(n); show(`+ ${n}: push ${n}.`, marks); }
    else if (op === '-') { terms.push(-n); show(`- ${n}: push -${n}.`, marks); }
    else {
      const top = terms.pop();
      const result = op === '*' ? top * n : Math.trunc(top / n);
      terms.push(result);
      show(op === '*' ? `* ${n}: times binds tighter, so ${top} * ${n} = ${result} replaces the top.` : `/ ${n}: ${top} / ${n} rounded towards zero is ${result}. It replaces the top.`, marks);
    }
    op = text[i + 1];
  });
  show(`Add up the stack: ${terms.join(' + ').replaceAll('+ -', '- ')} = ${terms.reduce((a, b) => a + b)}.`);
  return frames;
};

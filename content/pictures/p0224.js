// Problem 224 on our own example: 9-(3+1)+2.
export default () => {
  const text = [...'9-(3+1)+2'];
  const outside = [];
  let sum = 0;
  let sign = 1;
  let number = 0;
  const frames = [];
  const plus = (s) => (s === 1 ? '+' : '-');
  const show = (caption, i) => frames.push({
    caption,
    rows: [
      { label: 'text', items: text, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'sum, sign and number', items: [sum, plus(sign), number] },
      { label: 'put aside: sum and sign', items: outside.length ? outside.flatMap(([a, b]) => [a, plus(b)]) : [''] },
    ],
  });
  show('Read from left to right. At the start the sum is 0 and the sign is plus.');
  text.forEach((c, i) => {
    if (/\d/.test(c)) {
      number = number * 10 + Number(c);
      show(`Read the number ${number}. It is added when we know that it has ended.`, i);
    } else if (c === '(') {
      outside.push([sum, sign]);
      const [a, b] = [sum, plus(sign)];
      sum = 0;
      sign = 1;
      show(`The bracket opens: put the sum ${a} and the sign ${b} aside, and start again with 0.`, i);
    } else if (c === ')') {
      const inner = sum + sign * number;
      const [a, b] = outside.pop();
      sum = a + b * inner;
      sign = 1;
      number = 0;
      show(`The bracket closes with the value ${inner}. Outside ${a} and ${plus(b)} waited: ${a} ${plus(b)} ${inner} = ${sum}.`, i);
    } else {
      const old = sum;
      const added = number;
      const how = plus(sign);
      sum += sign * number;
      number = 0;
      sign = c === '+' ? 1 : -1;
      show(text[i - 1] === ')'
        ? `The bracket is in the sum already. The next sign is ${c}.`
        : `The number has ended: ${old} ${how} ${added} = ${sum}. The next sign is ${c}.`, i);
    }
  });
  const old = sum;
  sum += sign * number;
  const added = number;
  number = 0;
  show(`The end. Add the last number: ${old} ${plus(sign)} ${added} = ${sum}.`);
  return frames;
};

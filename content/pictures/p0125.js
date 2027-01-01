// Problem 125 on our own example: Top spot!
export default () => {
  const text = [...'Top spot!'];
  const counts = (c) => /[a-z0-9]/i.test(c);
  let left = 0;
  let right = text.length - 1;
  const done = {};
  const frames = [];
  const show = (caption, marks = {}) => frames.push({
    caption,
    rows: [{
      label: 'text', items: text.map((c) => (c === ' ' ? '' : c)), marks: { ...done, ...marks },
      pointers: left === right ? { 'left and right': left } : { left, right },
    }],
  });
  show('Compare from the outside to the inside. Only letters and digits count.');
  while (left < right) {
    const [a, b] = [text[left], text[right]];
    if (!counts(a)) {
      done[left] = 'out';
      left++;
      show(`On the left is ${a === ' ' ? 'a space' : a}. It doesn't count, so left moves on.`);
    } else if (!counts(b)) {
      done[right] = 'out';
      right--;
      show(`On the right is ${b === ' ' ? 'a space' : b}. It doesn't count, so right moves on.`);
    } else {
      show(a === b ? `${a} and ${b} are the same.` : `${a} and ${b} are the same letter in lower case.`, { [left]: 'found', [right]: 'found' });
      done[left] = 'found';
      done[right] = 'found';
      left++;
      right--;
    }
  }
  show(`The pointers meet at ${text[left]}. Every pair was the same, so the text is a palindrome.`);
  return frames;
};

// Problem 9 on our own example: 47374.
export default () => {
  let x = 47374;
  let back = 0;
  const frames = [];
  const digits = (n) => (n ? [...String(n)] : ['']);
  const show = (caption, mark) => frames.push({
    caption,
    rows: [
      { label: 'x, what is left of it', items: digits(x), marks: mark === 'end' ? { 0: 'found', 1: 'found' } : x > back ? { [digits(x).length - 1]: 'on' } : {} },
      { label: 'back, the end turned round', items: digits(back), marks: mark === 'end' ? { 0: 'found', 1: 'found', 2: 'out' } : {} },
    ],
  });
  show('Take digits off the end of x until half of the number is turned round.');
  while (x > back) {
    const digit = x % 10;
    back = back * 10 + digit;
    x = Math.floor(x / 10);
    show(`Take the ${digit}. ${x > back ? `${x} is still larger than ${back}, so go on.` : `${x} isn't larger than ${back}, so the middle is reached.`}`);
  }
  show(`The digit ${back % 10} in the middle doesn't matter. Without it back is ${Math.floor(back / 10)}, the same as x: a palindrome.`, 'end');
  return frames;
};

// Problem 21 on our own example: 2, 5, 9 and 1, 5, 6, 11.
export default () => {
  let a = [2, 5, 9];
  let b = [1, 5, 6, 11];
  const out = [];
  const frames = [];
  const list = (label, items, pointers, marks = {}) => ({ label, items: items.length ? [...items] : [''], links: true, pointers: items.length ? pointers : {}, marks });
  const show = (caption, marks = {}) => frames.push({
    caption,
    rows: [
      list('list1', a, { list1: 0 }),
      list('list2', b, { list2: 0 }),
      list('the result', out, { tail: out.length - 1 }, marks),
    ],
  });
  show('Compare the two first nodes. The smaller one comes next in the result.');
  while (a.length && b.length) {
    const [x, y] = [a[0], b[0]];
    if (x <= y) a = a.slice(1);
    else b = b.slice(1);
    out.push(Math.min(x, y));
    show(x === y ? `Both are ${x}. Take the one of list1.` : x < y ? `${x} is smaller than ${y}: take it from list1.` : `${y} is smaller than ${x}: take it from list2.`, { [out.length - 1]: 'found' });
  }
  const rest = a.length ? a : b;
  const from = out.length;
  const name = a.length ? 'list2' : 'list1';
  out.push(...rest);
  a = [];
  b = [];
  show(`${name} is empty. Hang on the rest of the other list, ${rest.join(', ')}, with one link.`, Object.fromEntries(rest.map((_, i) => [from + i, 'found'])));
  return frames;
};

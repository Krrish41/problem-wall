// Problem 88 on our own example: three and three numbers.
export default () => {
  const [m, n] = [3, 3];
  const a = [2, 5, 9, '', '', ''];
  const b = [1, 6, 7];
  let [i, j] = [m - 1, n - 1];
  const frames = [];
  const show = (caption, to, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'nums1', items: [...a], index: true, pointers: { ...(i >= 0 ? { i } : {}), ...(to === undefined ? {} : { to }) }, marks: { ...Object.fromEntries(a.flatMap((_, k) => (k > i + j + 1 ? [[k, 'found']] : []))), ...marks } },
      { label: 'nums2', items: b, pointers: j >= 0 ? { j } : {}, marks: Object.fromEntries(b.flatMap((_, k) => (k > j ? [[k, 'out']] : []))) },
    ],
  });
  show('The free places are at the end of nums1. So write from the back, the largest number first.', m + n - 1);
  for (let to = m + n - 1; j >= 0; to--) {
    if (i >= 0 && a[i] > b[j]) {
      const text = `${a[i]} is larger than ${b[j]}. Write ${a[i]} to place ${to}.`;
      a[to] = a[i--];
      show(text, to);
    } else {
      const text = i >= 0 ? `${b[j]} isn't smaller than ${a[i]}. Write ${b[j]} to place ${to}.` : `nums1 is used up. Write ${b[j]} to place ${to}.`;
      a[to] = b[j--];
      show(text, to);
    }
  }
  show('nums2 is used up, and nums1 is in order.');
  return frames;
};

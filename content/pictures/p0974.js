// Problem 974 on our own example: k = 4.
export default () => {
  const nums = [3, 1, -4, 6, 2];
  const k = 4;
  const seen = Array(k).fill(0);
  seen[0] = 1;
  let sum = 0;
  let count = 0;
  const frames = [];
  const show = (caption, i, rest) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'remainder 0 to 3: how often seen', items: [...seen], index: true, marks: rest === undefined ? {} : { [rest]: 'found' } },
    ],
  });
  show(`Count the stretches with a sum that 4 divides. The empty beginning has the remainder 0.`);
  nums.forEach((x, i) => {
    const old = sum;
    sum += x;
    const rest = ((sum % k) + k) % k;
    const partners = seen[rest];
    count += partners;
    seen[rest]++;
    show(`The running sum is ${old} ${x < 0 ? `- ${-x}` : `+ ${x}`} = ${sum}, remainder ${rest}. ${partners === 0 ? 'Not seen' : partners === 1 ? 'Seen once' : `Seen ${partners} times`} before, so ${partners} more. Count: ${count}.`, i, rest);
  });
  show(`${count} stretches, for example 3, 1 with the sum 4 and 6, 2 with the sum 8.`);
  return frames;
};

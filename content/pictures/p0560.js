// Problem 560 on our own example: stretches with the sum 3.
export default () => {
  const nums = [2, 1, -1, 3, -2, 4];
  const k = 3;
  const seen = new Map([[0, 1]]);
  let sum = 0;
  let count = 0;
  const frames = [];
  const show = (caption, i, hit) => {
    const keys = [...seen.keys()];
    frames.push({
      caption,
      rows: [
        { label: 'numbers', items: nums, marks: i < 0 ? {} : { [i]: 'on' } },
        { label: 'running sums seen so far', items: keys, marks: seen.has(hit) ? { [keys.indexOf(hit)]: 'found' } : {} },
        { label: 'how often', items: [...seen.values()] },
      ],
    });
  };
  show(`Count the stretches with the sum ${k}. Before the first number the running sum is 0.`, -1);
  nums.forEach((x, i) => {
    sum += x;
    const hits = seen.get(sum - k) ?? 0;
    count += hits;
    show(`The running sum is ${sum}. We need ${sum} - ${k} = ${sum - k}, ${hits ? `seen ${hits === 1 ? 'once' : `${hits} times`}` : 'never seen'}. Count: ${count}.`, i, sum - k);
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  });
  show(`${count} stretches have the sum ${k}.`, -1);
  return frames;
};

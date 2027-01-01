// Problem 1 on our own example: two numbers that make 7.
export default () => {
  const nums = [8, 5, 1, 6, 12];
  const target = 7;
  const seen = [];
  const frames = [];
  const show = (caption, marks = {}, found = -1) => frames.push({
    caption,
    rows: [
      { label: 'numbers', items: nums, index: true, marks },
      { label: 'map: the number', items: seen.length ? seen.map(([x]) => x) : [''], marks: found < 0 ? {} : { [found]: 'found' } },
      { label: 'map: its index', items: seen.length ? seen.map(([, i]) => i) : [''], marks: found < 0 ? {} : { [found]: 'found' } },
    ],
  });
  show(`Which two numbers add up to ${target}? The map starts empty.`);
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    const at = seen.findIndex(([x]) => x === need);
    if (at >= 0) {
      show(`${nums[i]} needs ${target} - ${nums[i]} = ${need}. The map has it, with the index ${seen[at][1]}.`, { [i]: 'found', [seen[at][1]]: 'found' }, at);
      show(`The answer is ${seen[at][1]} and ${i}. We never had to look at ${nums[i + 1]}.`, { [i]: 'found', [seen[at][1]]: 'found', [i + 1]: 'out' }, at);
      break;
    }
    seen.push([nums[i], i]);
    show(`${nums[i]} needs ${target} - ${nums[i]} = ${need}. The map doesn't have it. Store ${nums[i]} with its index ${i}.`, { [i]: 'on' });
  }
  return frames;
};

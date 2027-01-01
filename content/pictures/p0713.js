// Problem 713 on our own example: k = 30.
export default () => {
  const nums = [4, 2, 6, 3, 1];
  const k = 30;
  let product = 1;
  let left = 0;
  let count = 0;
  const frames = [{ caption: `Count the stretches with a product below ${k}.`, rows: [{ label: 'numbers', items: nums, index: true }] }];
  const show = (caption, right) => frames.push({
    caption,
    rows: [{ label: 'numbers', items: nums, index: true, window: [left, right], pointers: left === right ? { 'left, right': left } : { left, right } }],
  });
  nums.forEach((x, right) => {
    product *= x;
    while (product >= k) {
      show(`The product is ${product}, too large. ${nums[left]} has to go.`, right);
      product /= nums[left];
      left++;
    }
    const size = right - left + 1;
    count += size;
    show(`The product is ${product}. ${size === 1 ? 'One stretch ends' : `${size} stretches end`} at ${x}. Count: ${count}.`, right);
  });
  frames.push({ caption: `${count} stretches have a product below ${k}.`, rows: [{ label: 'numbers', items: nums, index: true }] });
  return frames;
};

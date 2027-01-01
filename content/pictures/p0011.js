// Problem 11 on our own example: six lines, drawn as columns.
export default () => {
  const height = [3, 7, 2, 5, 6, 4];
  const high = Math.max(...height);
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  const frames = [];
  const show = (caption, done = false) => {
    const marks = {};
    const level = Math.min(height[left], height[right]);
    const cells = Array.from({ length: high }, (_, r) => height.map((h, c) => {
      const y = high - r;
      if (!done && (c === left || c === right) && y <= h) marks[`${r},${c}`] = 'on';
      else if (!done && c > left && c < right && y <= level) marks[`${r},${c}`] = 'found';
      else if (y > h) marks[`${r},${c}`] = 'out';
      return y === h ? h : '';
    }));
    frames.push({ caption, grid: { label: 'heights, with the water between two lines', cells, marks } });
  };
  while (left < right) {
    const level = Math.min(height[left], height[right]);
    const area = level * (right - left);
    const better = area > best;
    best = Math.max(best, area);
    const shorter = height[left] < height[right];
    show(`Lines ${height[left]} and ${height[right]}: height ${level}, width ${right - left}, area ${area}${better ? ', the best so far' : ''}. Drop the ${shorter ? 'left' : 'right'} one${height[left] === height[right] ? '' : ', it is shorter'}.`);
    if (shorter) left++;
    else right--;
  }
  show(`The two pointers meet. The largest area is ${best}.`, true);
  return frames;
};

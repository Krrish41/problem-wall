// Problem 42 on our own example: seven bars, drawn as columns.
export default () => {
  const height = [3, 1, 2, 0, 4, 1, 2];
  const high = Math.max(...height);
  const water = height.map(() => 0);
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  const frames = [];
  const show = (caption, at) => {
    const marks = {};
    const cells = Array.from({ length: high }, (_, r) => height.map((h, c) => {
      const y = high - r;
      if (y <= h) marks[`${r},${c}`] = c === at ? 'on' : '';
      else if (y <= h + water[c]) marks[`${r},${c}`] = 'found';
      else marks[`${r},${c}`] = 'out';
      return y === h ? h : '';
    }));
    frames.push({
      caption,
      grid: { label: 'bars with their heights, the water is green', cells, marks },
      rows: [{ label: 'highest from the left and from the right', items: [leftMax, rightMax] }],
    });
  };
  show('How much water stays above each bar? Work from both ends towards the middle.');
  while (left < right) {
    const fromLeft = height[left] < height[right];
    const at = fromLeft ? left : right;
    const text = fromLeft
      ? `Left ${height[left]} is lower than right ${height[right]}: work on the left.`
      : `Right ${height[right]} is not higher than left ${height[left]}: work on the right.`;
    if (fromLeft) leftMax = Math.max(leftMax, height[left]);
    else rightMax = Math.max(rightMax, height[right]);
    const top = fromLeft ? leftMax : rightMax;
    water[at] = top - height[at];
    show(`${text} Water above it: ${top} - ${height[at]} = ${water[at]}.`, at);
    if (fromLeft) left++;
    else right--;
  }
  show(`The pointers meet at the highest bar. In all, ${water.reduce((a, b) => a + b)} units of water stay.`);
  return frames;
};

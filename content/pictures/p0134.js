// Problem 134 on our own example: five stations on a circle.
export default () => {
  const gas = [3, 1, 5, 2, 4];
  const cost = [4, 2, 1, 4, 3];
  const left = gas.map((g, i) => g - cost[i]);
  let [tank, total, start] = [0, 0, 0];
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'petrol at the station minus the cost of the next way', items: left, index: true, pointers: start < gas.length ? { start, ...(i === undefined ? {} : { i }) } : { i }, marks },
      { label: 'tank, total', items: [tank, total] },
    ],
  });
  show('What counts is the difference: petrol minus the cost of the way to the next station.');
  left.forEach((d, i) => {
    total += d;
    tank += d;
    if (tank < 0) {
      const dry = tank;
      const from = start;
      tank = 0;
      start = i + 1;
      show(`The tank would be ${dry}. ${from === i ? `Station ${i} is no start` : `No station from ${from} to ${i} is a start`}. Try ${start} with an empty tank.`, i, { [i]: 'on' });
    } else show(`The tank holds ${tank} after the way from station ${i}.`, i, { [i]: 'on' });
  });
  show(`The total is ${total}, so it isn't negative. That covers the stations before the start as well: start at ${start}.`, undefined, { [start]: 'found' });
  let t = 0;
  const round = gas.map((_, k) => (t += left[(start + k) % gas.length]));
  show(`Check: from station ${start} the tank holds ${round.join(', ')}. It never falls below 0.`, undefined, { [start]: 'found' });
  return frames;
};

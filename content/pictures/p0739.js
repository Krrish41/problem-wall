// Problem 739 on our own example: six days.
export default () => {
  const t = [21, 19, 18, 20, 20, 23];
  const wait = t.map(() => 0);
  const open = [];
  const frames = [];
  const show = (caption, day, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'temperature', items: t, index: true, marks: day === undefined ? {} : { [day]: 'on' } },
      { label: 'days to wait', items: [...wait], marks },
      { label: 'stack: days that still wait', items: open.length ? [...open] : [''] },
    ],
  });
  show('Every day waits on the stack until a warmer one comes.');
  t.forEach((warm, day) => {
    while (open.length && t[open.at(-1)] < warm) {
      const earlier = open.pop();
      wait[earlier] = day - earlier;
      show(`Day ${day} has ${warm} degrees, warmer than day ${earlier} with ${t[earlier]}. Day ${earlier} waited ${day} - ${earlier} = ${wait[earlier]}.`, day, { [earlier]: 'found' });
    }
    const top = open.at(-1);
    open.push(day);
    show(top === undefined ? `The stack is empty. Day ${day} waits.` : `Day ${top} isn't colder than ${warm} degrees. Day ${day} waits as well.`, day);
  });
  show(`The end. Day ${open.join(' and ')} keeps 0, because no warmer day came.`);
  return frames;
};

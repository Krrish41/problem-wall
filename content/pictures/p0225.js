// Problem 225 on our own example: push 3, push 8, push 5, pop, top.
export default () => {
  const queue = [];
  const frames = [];
  const show = (caption, marks = {}) => frames.push({
    caption,
    rows: [{ label: 'queue, the front on the left', items: queue.length ? [...queue] : [''], marks }],
  });
  show('The newest element shall always stand at the front.');
  for (const x of [3, 8, 5]) {
    queue.push(x);
    show(queue.length === 1 ? `push ${x}: it is alone, so it is at the front.` : `push ${x}: it arrives at the back.`, { [queue.length - 1]: 'on' });
    for (let i = 1; i < queue.length; i++) {
      const moved = queue.shift();
      queue.push(moved);
      show(`Take ${moved} from the front and add it at the back.${queue[0] === x ? ` Now ${x} is at the front.` : ''}`, { [queue.indexOf(x)]: queue[0] === x ? 'found' : 'on' });
    }
  }
  const gone = queue.shift();
  show(`pop: the front is ${gone}, the newest. It leaves.`);
  show(`top: now ${queue[0]} is at the front. It was the newest before ${gone}.`, { 0: 'found' });
  return frames;
};

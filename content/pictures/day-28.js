// The worked example of day 28: the first letter that came only once.
export default () => {
  const stream = [...'pepae'];
  const names = ['a', 'e', 'p'];
  const count = { a: 0, e: 0, p: 0 };
  const queue = [];
  const frames = [];
  const show = (caption, i, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'letters that come in', items: stream, marks: Object.fromEntries(stream.map((_, k) => [k, k === i ? 'on' : i !== undefined && k < i ? '' : 'out'])) },
      { label: 'how often: a, e, p', items: names.map((n) => count[n]), marks },
      { label: 'queue of the letters, the front on the left', items: queue.length ? [...queue] : [''], marks: queue.length ? { 0: 'found' } : {} },
    ],
  });
  show('A count for each letter, and a queue for the order of arrival.');
  stream.forEach((letter, i) => {
    count[letter]++;
    const fresh = count[letter] === 1;
    if (fresh) queue.push(letter);
    const gone = [];
    while (queue.length && count[queue[0]] > 1) gone.push(queue.shift());
    const now = `The answer is ${queue[0]}.`;
    show(fresh ? `${letter} comes for the first time and joins the queue. ${now}` : `${letter} comes again. ${gone.length ? `At the front ${gone.join(' and ')} has come twice, so throw it away. ` : ''}${now}`, i, { [names.indexOf(letter)]: 'on' });
  });
  return frames;
};

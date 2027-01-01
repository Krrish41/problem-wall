// Problem 131 on our own example: noon.
export default () => {
  const s = 'noon';
  const frames = [];
  const found = [];
  const pieces = [];
  let from = 0;
  const owner = () => {
    const marks = {};
    let i = 0;
    pieces.forEach((p) => { for (const _ of p) marks[i++] = 'found'; });
    return marks;
  };
  const show = (caption, marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'the text', items: [...s], index: true, pointers: from < s.length ? { from } : {}, marks: { ...owner(), ...marks } },
      { label: 'pieces so far', items: pieces.length ? [...pieces] : [''] },
      { label: 'ways found', items: [found.length] },
    ],
  });
  show('Cut noon into palindromes. The first piece starts at place 0.');
  const mirrored = (t) => [...t].reverse().join('') === t;
  const cut = (at) => {
    from = at;
    if (at === s.length) {
      found.push([...pieces]);
      show(`The end is reached. Way ${found.length}: ${pieces.join(' | ')}.`);
      return;
    }
    for (let end = at; end < s.length; end++) {
      const piece = s.slice(at, end + 1);
      from = at;
      const marks = Object.fromEntries([...piece].map((_, k) => [at + k, 'on']));
      if (!mirrored(piece)) {
        if (at === 0) show(`${piece} backwards is ${[...piece].reverse().join('')}. That is no palindrome, so skip it.`, marks);
        continue;
      }
      show(`${piece} is a palindrome. Take it and go on behind it.`, marks);
      pieces.push(piece);
      cut(end + 1);
      pieces.pop();
    }
  };
  cut(0);
  from = s.length;
  show(`All first pieces are tried. There are ${found.length} ways: ${found.map((w) => w.join(' | ')).join(', ')}.`);
  return frames;
};

// Problem 392 on our own example: mat in market.
export default () => {
  const [s, t] = ['mat', 'market'];
  const frames = [];
  let next = 0;
  const seen = {};
  const show = (caption, i, mark) => frames.push({
    caption,
    rows: [
      { label: 's', items: [...s], pointers: { next }, marks: { ...Object.fromEntries([...s].slice(0, next).map((_, k) => [k, 'found'])), ...(mark === 'on' ? { [next]: 'on' } : {}) } },
      { label: 't', items: [...t], pointers: i === undefined ? {} : { i }, marks: { ...seen, ...(mark === 'on' ? { [i]: 'on' } : {}) } },
    ],
  });
  show('next stands on the letter of s we wait for. Read t from left to right.');
  [...t].forEach((letter, i) => {
    if (letter === s[next]) {
      seen[i] = 'found';
      next++;
      show(next < s.length ? `${letter} is the letter we wait for. Take it, and wait for ${s[next]}.` : `${letter} is the last letter we wait for. All of s is found.`, i);
    } else show(`${letter} isn't ${s[next]}. Leave it out.`, i, 'on');
  });
  show('mat is in market: true.');
  return frames;
};

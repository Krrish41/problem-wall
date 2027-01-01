// Problem 383 on our own example: seed out of deserve.
export default () => {
  const note = [...'seed'];
  const magazine = [...'deserve'];
  const letters = ['d', 'e', 's', 'r', 'v'];
  const left = letters.map((c) => magazine.filter((m) => m === c).length);
  const frames = [];
  const show = (caption, i, mark) => frames.push({
    caption,
    rows: [
      { label: 'the note', items: note, marks: i === undefined ? {} : { [i]: 'on' } },
      { label: 'letters of the magazine', items: letters },
      { label: 'how many are left', items: [...left], marks: mark === undefined ? {} : { [mark]: 'found' } },
    ],
  });
  frames.push({ caption: 'Can you cut the note out of the magazine?', rows: [{ label: 'the note', items: note }, { label: 'the magazine', items: magazine }] });
  show('Count the letters of the magazine first.');
  note.forEach((c, i) => {
    const at = letters.indexOf(c);
    left[at]--;
    show(`Take one ${c}. ${left[at] ? `${left[at]} ${left[at] === 1 ? 'is' : 'are'} left.` : 'None is left, but 0 is still fine.'}`, i, at);
  });
  show('No count fell below 0, so the note can be written. What is left over doesn\'t matter.');
  return frames;
};

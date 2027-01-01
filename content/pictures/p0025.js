// Problem 25 on our own example: eight nodes in groups of three.
export default () => {
  const k = 3;
  let list = [1, 2, 3, 4, 5, 6, 7, 8];
  const frames = [];
  const show = (caption, window, turned = [''], marks = {}) => frames.push({
    caption,
    rows: [
      { label: 'list', items: [...list], links: true, window, marks },
      { label: 'the group, turned round', items: turned, links: true },
    ],
  });
  show(`Turn the list round in groups of ${k}.`, [0, -1]);
  for (let from = 0; ; from += k) {
    const left = list.length - from;
    if (left < k) {
      show(`Look ${k} nodes ahead: only ${left} are left. They stay as they are.`, [from, list.length - 1]);
      break;
    }
    show(`Look ${k} nodes ahead: the group is complete.`, [from, from + k - 1]);
    const turned = [];
    for (let i = from; i < from + k; i++) {
      turned.unshift(list[i]);
      show(i === from
        ? `${list[i]} will be the last of its group, so it points to ${list[from + k] ?? 'the end'}, the node behind the group.`
        : `${list[i]} now points to ${list[i - 1]}.`, [from, from + k - 1], [...turned], { [i]: 'on' });
    }
    list = [...list.slice(0, from), ...turned, ...list.slice(from + k)];
    show(from
      ? `Hang the group in behind ${list[from - 1]}. The next group starts after ${list[from + k - 1]}.`
      : `The list now begins with ${list[0]}. The next group starts after ${list[k - 1]}.`,
    [from, from + k - 1], [''], Object.fromEntries(turned.map((_, i) => [from + i, 'found'])));
  }
  return frames;
};

// Problem 143 on our own example: six nodes.
export default () => {
  const list = [5, 8, 2, 9, 4, 7];
  const half = Math.ceil(list.length / 2);
  let front = list.slice(0, half);
  let back = list.slice(half).reverse();
  const woven = [];
  const frames = [
    { caption: 'The order shall be first, last, second, second to last and so on.', rows: [{ label: 'the list', items: list, links: true }] },
    { caption: 'Find the middle with slow and fast. Behind slow the second half begins.', rows: [{ label: 'the list', items: list, links: true, pointers: { slow: 2, fast: 4 }, window: [3, 5] }] },
    { caption: 'Cut, and turn the second half round. Now the last node can be reached first.', rows: [{ label: 'first half', items: front, links: true }, { label: 'second half, turned round', items: back, links: true, marks: { 0: 'on' } }] },
  ];
  while (back.length) {
    const [a, b] = [front[0], back[0]];
    front = front.slice(1);
    back = back.slice(1);
    woven.push(a, b);
    frames.push({
      caption: `Take ${a} from the first half and ${b} from the second.`,
      rows: [
        { label: 'first half', items: front.length ? front : [''], links: true },
        { label: 'second half, turned round', items: back.length ? back : [''], links: true },
        { label: 'woven together', items: [...woven], links: true, marks: { [woven.length - 2]: 'found', [woven.length - 1]: 'found' } },
      ],
    });
  }
  frames.push({ caption: `The result: ${woven.join(', ')}.`, rows: [{ label: 'the list', items: woven, links: true, marks: Object.fromEntries(woven.map((_, i) => [i, 'found'])) }] });
  return frames;
};

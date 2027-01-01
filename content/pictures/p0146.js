// Problem 146 on our own example: a cache for three entries.
export default () => {
  const capacity = 3;
  let list = [];
  const frames = [];
  const show = (caption, key, gone) => {
    frames.push({
      caption,
      rows: [
        { label: 'key:value, the latest use on the left', items: list.length ? list.map(([k, v]) => `${k}:${v}`) : [''], links: list.length > 0, marks: key === undefined ? {} : { [list.findIndex(([k]) => k === key)]: 'found' } },
        { label: 'keys in the map', items: list.length ? list.map(([k]) => k).sort((a, b) => a - b) : [''] },
        { label: 'thrown out', items: [gone ?? ''], marks: gone === undefined ? {} : { 0: 'on' } },
      ],
    });
  };
  show('The cache holds 3 entries. The list keeps the order of use, the map finds a key.');
  const put = (key, value) => {
    const known = list.some(([k]) => k === key);
    list = [[key, value], ...list.filter(([k]) => k !== key)];
    const gone = list.length > capacity ? list.pop() : undefined;
    show(`put(${key}, ${value}): ${known ? 'the key is known. New value, and to the front.' : 'a new entry at the front.'}${gone ? ` That is one too many, so the last one, key ${gone[0]}, has to go.` : ''}`, key, gone && `${gone[0]}:${gone[1]}`);
  };
  const get = (key) => {
    const node = list.find(([k]) => k === key);
    if (node) list = [node, ...list.filter((n) => n !== node)];
    show(node ? `get(${key}): return ${node[1]}. That counts as use, so it moves to the front.` : `get(${key}): the key isn't there, return -1.`, node ? key : undefined);
  };
  put(4, 10);
  put(7, 20);
  put(9, 30);
  get(4);
  put(2, 40);
  get(7);
  put(9, 35);
  return frames;
};

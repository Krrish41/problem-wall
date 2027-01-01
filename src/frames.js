// The moving pictures of the lessons. Each one runs the algorithm on its input and keeps
// a frame per step, so that the picture can't disagree with the code.

const frame = (caption, view) => ({ caption, ...view });

const generators = {
  // A linked list whose last node points back to the node at index `back`.
  'fast-slow'({ values, back }) {
    const next = (i) => (i + 1 < values.length ? i + 1 : back);
    const view = (slow, fast) => ({ rows: [{ items: values, links: true, back, pointers: { slow, fast } }] });
    let slow = 0;
    let fast = 0;
    const frames = [frame('Both pointers start at the head.', view(slow, fast))];
    do {
      slow = next(slow);
      fast = next(next(fast));
      frames.push(frame(
        slow === fast
          ? `Both stand on ${values[slow]}: they met, so the list has a cycle.`
          : `slow takes one step to ${values[slow]}, fast takes two to ${values[fast]}.`,
        view(slow, fast),
      ));
    } while (slow !== fast);
    return frames;
  },

  // The first index whose value is at least the target. The empty box stands for "past the end".
  'lower-bound'({ values, target }) {
    const n = values.length;
    let lo = 0;
    let hi = n;
    const view = (pointers, found) => {
      const marks = {};
      for (let i = 0; i <= n; i++) if (i < lo || i > hi) marks[i] = 'out';
      if (pointers.mid !== undefined) marks[pointers.mid] = 'on';
      if (found !== undefined) marks[found] = 'found';
      return { rows: [{ items: [...values, ''], index: true, marks, pointers }] };
    };
    const frames = [frame(`Find the first number that is at least ${target}. The answer lies between lo and hi.`, view({ lo, hi }))];
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      const small = values[mid] < target;
      frames.push(frame(
        small
          ? `mid holds ${values[mid]}, smaller than ${target}: it and all before it are out, so lo = ${mid + 1}.`
          : `mid holds ${values[mid]}, at least ${target}: it may be the answer, so hi = ${mid}.`,
        view({ lo, mid, hi }),
      ));
      if (small) lo = mid + 1;
      else hi = mid;
    }
    frames.push(frame(`lo and hi meet at index ${lo}: ${values[lo] ?? 'past the end'} is the first number that is at least ${target}.`, view({ lo, hi }, lo)));
    return frames;
  },

  // The longest stretch whose sum stays within the limit.
  'sliding-window'({ values, limit }) {
    let left = 0;
    let sum = 0;
    let best = 0;
    const view = (right) => ({
      rows: [{ items: values, index: true, window: [left, right], pointers: right < left ? {} : { left, right } }],
    });
    const frames = [frame(`Find the longest stretch with a sum of at most ${limit}. The window is empty.`, view(-1))];
    for (let right = 0; right < values.length; right++) {
      sum += values[right];
      if (sum > limit) {
        frames.push(frame(`Take in ${values[right]}: the sum is ${sum}, over ${limit}.`, view(right)));
        while (sum > limit) {
          sum -= values[left];
          left++;
          frames.push(frame(`Let go of ${values[left - 1]} on the left: the sum is ${sum}.`, view(right)));
        }
      }
      const length = right - left + 1;
      best = Math.max(best, length);
      frames.push(frame(`The sum is ${sum}, the length ${length}. Longest so far: ${best}.`, view(right)));
    }
    return frames;
  },

  // Two numbers of a sorted array that add up to the target.
  'pair-sum'({ values, target }) {
    let left = 0;
    let right = values.length - 1;
    const view = (found) => {
      const marks = {};
      for (let i = 0; i < values.length; i++) if (i < left || i > right) marks[i] = 'out';
      if (found) marks[left] = marks[right] = 'found';
      return { rows: [{ items: values, index: true, marks, pointers: { left, right } }] };
    };
    const frames = [frame(`Find two numbers that add up to ${target}. Start at both ends.`, view())];
    while (left < right) {
      const sum = values[left] + values[right];
      if (sum === target) {
        frames.push(frame(`${values[left]} + ${values[right]} = ${target}. Found.`, view(true)));
        break;
      }
      const small = sum < target;
      const text = `${values[left]} + ${values[right]} = ${sum}, too ${small ? 'small' : 'large'}: ` +
        `${small ? values[left] : values[right]} can't be in a pair, move ${small ? 'left' : 'right'} inwards.`;
      if (small) left++;
      else right--;
      frames.push(frame(text, view()));
    }
    return frames;
  },

  // Counting the stretches that add up to k with running sums.
  'prefix-sum'({ values, k }) {
    const sums = values.map(() => '');
    const seen = new Map([[0, 1]]);
    let sum = 0;
    let count = 0;
    const view = (i, marks = {}) => ({
      rows: [
        { label: 'numbers', items: values, marks: i < 0 ? {} : { [i]: 'on' } },
        { label: 'running sum', items: [...sums], index: true, marks },
      ],
    });
    const frames = [frame(`Count the stretches with a sum of ${k}. Before the first number the running sum is 0, seen once.`, view(-1))];
    values.forEach((value, i) => {
      sum += value;
      sums[i] = sum;
      const hits = seen.get(sum - k) ?? 0;
      count += hits;
      const marks = { [i]: 'on' };
      sums.forEach((s, j) => { if (j < i && s === sum - k) marks[j] = 'found'; });
      frames.push(frame(
        `Sum ${sum}. ${sum} - ${k} = ${sum - k} was seen ${hits} time${hits === 1 ? '' : 's'}: ` +
          `${hits} stretch${hits === 1 ? '' : 'es'} end here. Total ${count}.`,
        view(i, marks),
      ));
      seen.set(sum, (seen.get(sum) ?? 0) + 1);
    });
    return frames;
  },

  // The slowest eating speed that finishes all piles in time: a binary search over the speeds.
  'answer-search'({ piles, hours }) {
    const speeds = Array.from({ length: Math.max(...piles) }, (_, i) => i + 1);
    let lo = 1;
    let hi = speeds.length;
    const view = (mid, done) => {
      const marks = {};
      speeds.forEach((s, i) => { if (s < lo || s > hi) marks[i] = 'out'; });
      if (mid) marks[mid - 1] = 'on';
      if (done) marks[lo - 1] = 'found';
      const pointers = mid ? { lo: lo - 1, mid: mid - 1, hi: hi - 1 } : { lo: lo - 1, hi: hi - 1 };
      return { rows: [{ label: 'piles', items: piles }, { label: 'speeds we could choose', items: speeds, marks, pointers }] };
    };
    const frames = [frame(`All piles must be eaten within ${hours} hours. Which is the slowest speed that manages it?`, view())];
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      const need = piles.reduce((total, pile) => total + Math.ceil(pile / mid), 0);
      const fits = need <= hours;
      frames.push(frame(
        `Speed ${mid} needs ${need} hours: ${fits ? `fast enough, so hi = ${mid}.` : `too slow, so lo = ${mid + 1}.`}`,
        view(mid),
      ));
      if (fits) hi = mid;
      else lo = mid + 1;
    }
    frames.push(frame(`Speed ${lo} is the slowest that finishes in time.`, view(undefined, true)));
    return frames;
  },

  // Backtracking over all choices of `size` numbers: a tree that is walked depth first.
  combinations({ values, size }) {
    const nodes = [];
    const edges = [];
    let leaf = 0;
    const build = (start, chosen, depth) => {
      const node = { id: nodes.length, text: `[${chosen.join(' ')}]`, y: depth, x: 0, done: chosen.length === size };
      nodes.push(node);
      const children = [];
      for (let i = start; chosen.length < size && i < values.length; i++) {
        const child = build(i + 1, [...chosen, values[i]], depth + 1);
        edges.push([node.id, child.id]);
        children.push(child);
      }
      node.x = children.length ? (children[0].x + children.at(-1).x) / 2 : leaf++;
      return node;
    };
    build(0, [], 0);
    const view = (at) => ({ tree: { nodes: nodes.map((n) => ({ ...n, mark: n.id === at ? 'on' : n.id > at ? 'out' : n.done ? 'found' : '' })), edges } });
    return nodes.map((node) => frame(
      node.id === 0 ? `Choose ${size} of ${values.join(', ')}. Start with nothing chosen.`
        : node.done ? `${node.text} has ${size} numbers: record it, then take the last one back.`
          : `Choose ${node.text.slice(1, -1).split(' ').at(-1)} and go one level deeper.`,
      view(node.id),
    ));
  },

  // Steps to every open cell of a maze, layer by layer.
  maze({ rows, start }) {
    const grid = rows.map((row) => [...row].map((c) => (c === '#' ? '#' : '')));
    let edge = [start];
    grid[start[0]][start[1]] = 0;
    const view = (fresh) => ({
      rows: grid.map((row) => ({
        items: row,
        marks: Object.fromEntries(row.map((v, c) => [c, v === '#' ? 'out' : v === fresh ? 'on' : v === '' ? '' : 'found'])),
      })),
    });
    const frames = [frame('The start is 0 steps away. It goes into the queue. # marks a wall.', view(0))];
    for (let step = 1; edge.length; step++) {
      const next = [];
      for (const [r, c] of edge) {
        for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
          if (grid[a]?.[b] === '') {
            grid[a][b] = step;
            next.push([a, b]);
          }
        }
      }
      edge = next;
      if (next.length) frames.push(frame(`Step ${step}: every new neighbour of the last layer, ${next.length} in all.`, view(step)));
    }
    return frames;
  },
  // A small min-heap that keeps the k largest numbers seen.
  'top-k'({ values, k }) {
    const heap = [];
    const sift = () => heap.sort((a, b) => a - b);   // a sorted array is a valid min-heap
    const view = (i, mark) => ({
      rows: [{ label: 'numbers arriving', items: values, marks: { [i]: 'on' } }],
      tree: {
        nodes: heap.map((v, j) => {
          const depth = Math.floor(Math.log2(j + 1));
          const place = j - (2 ** depth - 1);
          const levels = Math.floor(Math.log2(k)) + 1;
          return { id: j, text: String(v), y: depth, x: (place + 0.5) * 2 ** (levels - depth) - 0.5, mark: v === mark ? 'found' : j === 0 ? 'on' : '' };
        }),
        edges: heap.slice(1).map((_, j) => [Math.floor(j / 2), j + 1]),
      },
    });
    const frames = [];
    values.forEach((value, i) => {
      if (heap.length < k) {
        heap.push(value);
        sift();
        frames.push(frame(`Add ${value}. The heap may hold ${k} numbers.`, view(i, value)));
      } else if (value > heap[0]) {
        const out = heap.shift();
        heap.push(value);
        sift();
        frames.push(frame(`${value} beats the smallest, ${out}: ${out} leaves and ${value} comes in.`, view(i, value)));
      } else {
        frames.push(frame(`${value} is not larger than the smallest, ${heap[0]}: ignore it.`, view(i)));
      }
    });
    frames.push(frame(`The top of the heap, ${heap[0]}, is number ${k} from the top.`, view(values.length, heap[0])));
    return frames;
  },

  // Meetings sorted by their start, each put into the first room that is free again.
  rooms({ meetings }) {
    const sorted = [...meetings].sort((a, b) => a[0] - b[0]);
    const line = Array.from({ length: Math.max(...meetings.map((m) => m[1])) }, (_, i) => i);
    const rooms = [];
    const view = (room) => ({
      rows: (rooms.length ? rooms : [[]]).map((booked, r) => ({
        label: `room ${r + 1}, hour by hour`,
        items: line,
        marks: Object.fromEntries(line.map((hour) => {
          const at = booked.findIndex(([a, b]) => hour >= a && hour < b);
          return [hour, at < 0 ? 'out' : r === room && at === booked.length - 1 ? 'on' : 'found'];
        })),
      })),
    });
    const frames = [frame('Sort the meetings by their start. A meeting from a to b is over at b.', view(-1))];
    for (const [a, b] of sorted) {
      let room = rooms.findIndex((booked) => booked.at(-1)[1] <= a);
      const fresh = room < 0;
      if (fresh) room = rooms.push([]) - 1;
      rooms[room].push([a, b]);
      frames.push(frame(
        fresh ? `${a} to ${b}: no room is free at ${a}, so open room ${room + 1}.` : `${a} to ${b}: room ${room + 1} is free again.`,
        view(room),
      ));
    }
    return frames;
  },
  // Take courses in an order that never asks for one before what it needs.
  'topo-sort'({ spots, edges }) {
    const need = spots.map((_, i) => edges.filter(([, to]) => to === i).length);
    const queue = need.map((n, i) => (n ? null : i)).filter((i) => i !== null);
    const order = [];
    const view = (current) => ({
      tree: {
        arrows: true,
        nodes: spots.map(([x, y], i) => ({ id: i, x, y, text: String(i), under: `needs ${need[i]}`, mark: i === current ? 'on' : order.includes(i) ? 'found' : '' })),
        edges,
      },
      rows: [{ label: 'order so far', items: [...order, ...Array(spots.length - order.length).fill('')] }],
    });
    const frames = [frame('An arrow goes from a course to one that needs it. Start with the courses that need nothing.', view())];
    while (queue.length) {
      const course = queue.shift();
      order.push(course);
      for (const [from, to] of edges) {
        if (from === course && --need[to] === 0) queue.push(to);
      }
      frames.push(frame(`Take course ${course} and lower the count of every course that needed it.`, view(course)));
    }
    return frames;
  },

  // Words stored letter by letter, sharing their beginnings.
  trie({ words }) {
    const root = { letter: 'root', children: new Map(), word: false };
    const snapshot = (path) => {
      const nodes = [];
      const edges = [];
      let leaf = 0;
      const walk = (node, depth) => {
        const id = nodes.length;
        const entry = { id, y: depth, x: 0, text: node.letter === 'root' ? '' : node.letter, under: node.word ? 'word' : '', mark: path.includes(node) ? 'on' : node.word ? 'found' : '' };
        nodes.push(entry);
        const xs = [...node.children.values()].map((child) => {
          const childId = nodes.length;
          edges.push([id, childId]);
          return walk(child, depth + 1);
        });
        entry.x = xs.length ? (xs[0] + xs.at(-1)) / 2 : leaf++;
        return entry.x;
      };
      walk(root, 0);
      return { tree: { nodes, edges } };
    };
    const frames = [frame('The trie starts with an empty root.', snapshot([]))];
    for (const word of words) {
      let node = root;
      const path = [];
      let shared = 0;
      for (const letter of word) {
        if (node.children.has(letter)) shared++;
        else node.children.set(letter, { letter, children: new Map(), word: false });
        node = node.children.get(letter);
        path.push(node);
      }
      node.word = true;
      frames.push(frame(
        shared
          ? `Insert "${word}": the first ${shared} letter${shared === 1 ? ' is' : 's are'} already there, the rest is new.`
          : `Insert "${word}": one node per letter, and mark where the word ends.`,
        snapshot(path),
      ));
    }
    return frames;
  },

  // The cheapest way up: each stair has a price, and a step climbs one or two of them.
  'cheapest-stairs'({ values }) {
    const cost = [...values, 0];
    const best = cost.map(() => '');
    const view = (i) => ({
      rows: [
        { label: 'price of each stair, the last box is the top', items: [...values, 'top'], marks: { [i]: 'on' } },
        { label: 'cheapest way to stand there', items: [...best], index: true, marks: { [i]: 'found', [i - 1]: 'on', [i - 2]: 'on' } },
      ],
    });
    const frames = [frame('You may start on stair 0 or stair 1. Fill in the cheapest total for every stair.', view(-9))];
    cost.forEach((price, i) => {
      if (i < 2) {
        best[i] = price;
        frames.push(frame(`Stair ${i} can be the start, so it costs only its own price, ${price}.`, view(i)));
        return;
      }
      const from = Math.min(best[i - 1], best[i - 2]);
      best[i] = from + price;
      frames.push(frame(`Come from the cheaper of ${best[i - 1]} and ${best[i - 2]}: ${from} + ${price} = ${best[i]}.`, view(i)));
    });
    return frames;
  },

  // How many days in a row, ending today, had a price no higher than today's.
  span({ values }) {
    const span = values.map(() => '');
    const stack = [];
    const view = (i) => ({
      rows: [
        { label: 'price', items: values, index: true, marks: { [i]: 'on' } },
        { label: 'span', items: [...span] },
        { label: 'stack of higher prices, the top on the right', items: stack.length ? stack.map((j) => values[j]) : [''] },
      ],
    });
    const frames = [frame('Keep on a stack only the earlier days that had a higher price.', view(-9))];
    values.forEach((value, i) => {
      let popped = 0;
      while (stack.length && values[stack.at(-1)] <= value) {
        stack.pop();
        popped++;
      }
      span[i] = stack.length ? i - stack.at(-1) : i + 1;
      stack.push(i);
      frames.push(frame(
        `${value}: ${popped ? `remove ${popped} day${popped === 1 ? ' that was' : 's that were'} not higher` : 'nothing to remove'}. The span is ${span[i]}.`,
        view(i),
      ));
    });
    return frames;
  },
};

export function framesFor(animation) {
  const make = generators[animation?.type];
  return make ? make(animation.input) : [];
}

export const animationTypes = Object.keys(generators);

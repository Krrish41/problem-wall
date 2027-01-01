// The numbers behind the charts on Progress, each with its finding as a title.
// A chart without data is null: the page leaves it out.

const sum = (list) => list.reduce((a, b) => a + b, 0);

function levels(data) {
  const parts = data.levels.map((l) => ({ name: l.name, count: l.solved, total: l.total }));
  const solved = sum(parts.map((p) => p.count));
  if (!solved) return null;
  const most = Math.max(...parts.map((p) => p.count));
  const top = parts.filter((p) => p.count === most).map((p) => p.name.toLowerCase());
  const title = most === solved ? `Everything you solved was ${top[0]}`
    : top.length > 1 ? `You solved as many ${top[0]} as ${top[1]}`
      : most * 2 > solved ? `Most of what you solved was ${top[0]}` : `You solved more ${top[0]} than anything else`;
  return { title, solved, total: sum(parts.map((p) => p.total)), parts };
}

function help(data) {
  const { alone, hint, after } = data.help;
  const ticks = alone + hint + after;
  if (!ticks) return null;
  const title = alone === ticks ? 'You solved every one alone'
    : alone * 2 > ticks ? 'You solve most of them alone'
      : hint * 2 > ticks ? 'Most of them needed a hint'
        : after * 2 > ticks ? 'Most of them needed the solution' : 'Half of them or more needed help';
  return {
    title, ticks,
    parts: [{ name: 'Alone', count: alone }, { name: 'With hints', count: hint }, { name: 'After the solution', count: after }],
  };
}

// Average minutes of the ticks that had a timer running, by level.
function minutes(log) {
  const parts = ['Easy', 'Medium', 'Hard'].map((level) => {
    const own = log.attempts.filter((a) => a.level === level && a.result === 'solved' && a.seconds >= 30);
    return { name: level, count: own.length, minutes: own.length ? Math.max(1, Math.round(sum(own.map((a) => a.seconds)) / own.length / 60)) : 0 };
  }).filter((p) => p.count);
  if (!parts.length) return null;
  const usual = parts.reduce((a, b) => (b.count > a.count ? b : a));
  const article = usual.name === 'Easy' ? 'An' : 'A';
  return { title: `${article} ${usual.name.toLowerCase()} problem takes you about ${usual.minutes} min`, parts };
}

// Problems solved a week, from the first week in which something was solved.
function weeks(data) {
  const first = data.weeks.findIndex((w) => w.solved);
  if (first < 0) return null;
  const shown = data.weeks.slice(first);
  const best = Math.max(...shown.map((w) => w.solved));
  const title = shown.length === 1 ? `${best} solved in your first week` : `Your best week had ${best} solved`;
  const parts = shown.map((w, i) => ({
    name: i === shown.length - 1 ? 'This week' : w.from, count: w.solved, levels: w.levels ?? {},
  }));
  return { title, best, parts };
}

function topics(data) {
  if (!data.topics.some((t) => t.solved)) return null;
  const parts = data.topics.map((t) => ({ name: t.name, count: t.solved, total: t.total }))
    .sort((a, b) => b.count / b.total - a.count / a.total || b.count - a.count);
  return { title: `${parts[0].name}: your furthest topic`, parts };
}

export const facts = (data, log) => ({
  levels: levels(data), help: help(data), minutes: minutes(log), weeks: weeks(data), topics: topics(data),
});

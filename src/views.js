// Puts the plan, the history and the ticks together into what the pages show.
import {
  GIVE_UP_AFTER, addDays, daysBetween, dueList, seconds, solutionOpen,
} from './practice.js';
import { dayMark, finish, openSlots, settingsOn, streak, today } from './flow.js';

const longDate = (date) =>
  new Date(date + 'T12:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });

const shortDate = (date, month = 'long') =>
  new Date(date + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month, timeZone: 'UTC' });

const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function makeViews({ plan, catalog, history, content }) {
  const historyBy = new Map(history.map((h) => [h.number, h]));
  const topicName = Object.fromEntries(plan.topics);
  // A problem known only from a pasted table has no address of its own: search for it.
  const url = (number) => (catalog[number].slug
    ? `https://leetcode.com/problems/${catalog[number].slug}/`
    : `https://leetcode.com/problemset/?search=${number}`);
  // What every count is about: the problems of the plan.
  const planned = new Set(plan.days.flatMap((d) => d.slots.map(([number]) => number)));

  const solvedHere = (progress, number) =>
    progress.problems[number]?.attempts.filter((a) => a.result === 'solved') ?? [];

  // One short line under each problem of today.
  function reason(progress, slot, date) {
    const past = historyBy.get(slot.number);
    const attempts = (progress.problems[slot.number]?.attempts ?? []).filter((a) => a.date < date);
    if (progress.before.has(slot.number) && !solvedHere(progress, slot.number).length) return 'Solved before.';
    if (slot.due === 'comeback') return 'Good to be back. Start with a known one.';
    if (slot.carried) return 'Left open last time.';
    if (slot.due) {
      const last = attempts.at(-1);
      const ago = last ? count(daysBetween(last.date, date), 'day') : '';
      if (slot.due === 'gave-up') return 'Back after giving up.';
      if (slot.due === 'not-yet') return 'Not solved last time.';
      return `Again, ${ago} after solving it.`;
    }
    if (past && !past.solved && past.submissions && !solvedHere(progress, slot.number).length) return 'Tried on LeetCode, still open.';
    if (slot.role === 'warm-up') return 'Warm-up.';
    if (slot.role === 'mix') return 'Other topic: name the pattern yourself.';
    if (slot.role === 'repeat') return 'From an earlier pattern.';
    return 'Topic of the day.';
  }

  // Where a problem stands: "bare" is not solved yet, "project" tried.
  function standing(progress, number, todays) {
    const past = historyBy.get(number);
    const rec = progress.problems[number];
    const solved = Boolean(past?.solved) || solvedHere(progress, number).length > 0;
    // A mark that was taken back has no submissions and is no try.
    const tried = Boolean(past?.submissions) || (rec?.attempts.length ?? 0) > 0;
    const first = rec?.attempts[0];
    return {
      number,
      title: catalog[number].title,
      level: catalog[number].level,
      topic: catalog[number].topic,
      state: solved ? 'solved' : tried ? 'project' : 'bare',
      flash: !past && first?.result === 'solved' && first.tries === 1,
      today: todays.get(number) ?? null,
      before: progress.before.has(number) && !solvedHere(progress, number).length,
      planned: planned.has(number),
    };
  }

  function everyProblem(progress, slots, date) {
    const todays = new Map(slots.map((s) => [s.number, {
      // A problem from another topic keeps its topic to itself until it is ticked.
      hidden: s.role === 'mix' && !progress.problems[s.number]?.attempts.some((a) => a.date === date),
    }]));
    const numbers = Object.keys(catalog).map(Number).sort((a, b) => a - b);
    return numbers.map((n) => standing(progress, n, todays));
  }

  function problemRow(progress, number, date, now) {
    const rec = progress.problems[number];
    const last = rec?.attempts.at(-1);
    const { title, level } = catalog[number];
    return {
      number,
      title,
      level,
      url: url(number),
      minutes: plan.minutes[level],
      result: last?.date === date ? last.result : null,
      seconds: rec ? (last?.date === date && !seconds(rec, now) ? last.seconds : seconds(rec, now)) : 0,
      running: rec ? rec.timer.since !== null : false,
    };
  }

  // Numbers solved at some time, the easiest and most recent first: one of them
  // opens the first day after a longer break.
  function known(progress) {
    const here = Object.keys(progress.problems).map(Number).filter((n) => solvedHere(progress, n).length);
    const before = history.filter((h) => h.solved).sort((a, b) => b.last.localeCompare(a.last)).map((h) => h.number);
    const rank = { Easy: 0, Medium: 1, Hard: 2 };
    return [...new Set([...here, ...before])].sort((a, b) => rank[catalog[a].level] - rank[catalog[b].level]);
  }

  function ending(progress, date) {
    const end = finish(progress, plan, date);
    if (!end) return null;
    const late = end.daysLater > 0 ? `, ${count(end.daysLater, 'day')} later than planned` : '';
    return `You finish on ${shortDate(end.end)}${late}.`;
  }

  const ends = (progress, date) => {
    const end = finish(progress, plan, date);
    return end ? shortDate(end.end) : null;
  };

  // One line about the day before, only when something was left.
  function yesterday(progress, date, count_) {
    const mark = dayMark(progress, addDays(date, -1), date);
    if (mark.state === 'missed' && !mark.madeUp) return `Yesterday was missed. Nothing piles up: today is still ${count(count_, 'problem')}.`;
    if (mark.state === 'half') return `Yesterday ${mark.solved} of ${mark.total} solved. What was left comes first.`;
    return null;
  }

  function state(progress, date, now) {
    const day = today(progress, plan, date, known(progress));
    const chosen = plan.days[(day.planDay - 1) % plan.days.length];
    const next = plan.days[day.planDay % plan.days.length];
    const todays = day.slots.map((slot) => ({
      ...problemRow(progress, slot.number, date, now),
      role: slot.role,
      reason: reason(progress, slot, date),
      before: progress.before.has(slot.number) && !solvedHere(progress, slot.number).length,
    }));
    const lesson = content.lesson(chosen.day);
    const all = everyProblem(progress, day.slots, date);
    return {
      date,
      dateText: longDate(date),
      planDay: day.planDay,
      title: chosen.title,
      lesson: lesson && { day: chosen.day, title: lesson.title, minutes: lesson.minutes, read: progress.lessons[chosen.day] ?? null },
      problems: todays,
      minutes: todays.reduce((sum, p) => sum + (p.result ? 0 : p.minutes), 0) +
        (lesson && !progress.lessons[chosen.day] ? lesson.minutes : 0),
      leftOver: openSlots(progress, date)
        .filter((s) => !day.slots.some((slot) => slot.number === s.number))
        .map((s) => ({ ...problemRow(progress, s.number, date, now), reason: 'From an earlier day.' })),
      streak: streak(progress, date),
      finish: ending(progress, date),
      ends: ends(progress, date),
      yesterday: yesterday(progress, date, todays.length),
      tomorrow: day.planDay < plan.days.length ? next.title : null,
      comesBack: comesBack(progress, date),
      planDays: plan.days.length,
      total: planned.size,
      solved: all.filter((h) => h.planned && h.state === 'solved').length,
      rest: settingsOn(progress, date).restDays.includes(new Date(date + 'T12:00:00Z').getUTCDay()),
    };
  }

  const comesBack = (progress, date) => {
    let waiting = 0;
    return dueList(progress, date).map((d) => ({
      number: d.number,
      title: catalog[d.number].title,
      due: d.due,
      // Two a day: of those that are due, the rest wait their turn.
      dueText: d.due > date ? longDate(d.due) : (waiting += 1) <= 2 ? 'Next' : 'Later',
      after: d.after,
    }));
  };

  function story(progress, number) {
    const past = historyBy.get(number);
    return {
      history: past ? { solved: past.solved, submissions: past.submissions, last: longDate(past.last) } : null,
      attempts: (progress.problems[number]?.attempts ?? []).map((a) => ({ ...a, dateText: longDate(a.date) })),
    };
  }

  function problem(progress, number, date, now) {
    if (!catalog[number]) return null;
    const file = content.problem(number);
    const rec = progress.problems[number];
    const open = solutionOpen(progress, number, date);
    const slot = progress.days[date]?.slots.find((s) => s.number === number);
    const attempts = rec?.attempts ?? [];
    const secret = slot?.role === 'mix' && !attempts.some((a) => a.date === date);
    return {
      ...problemRow(progress, number, date, now),
      topic: secret ? null : topicName[catalog[number].topic],
      ask: file?.ask ?? null,
      hints: file?.hints.slice(0, open ? 3 : (rec?.hints ?? 0)) ?? [],
      hintCount: file?.hints.length ?? 0,
      giveUpAfter: GIVE_UP_AFTER,
      spentToday: attempts.filter((a) => a.date === date).reduce((sum, a) => sum + a.seconds, 0),
      solutionOpen: open,
      solution: open && file ? {
        spot: file.spot ?? [],
        why: file.why,
        time: file.time,
        space: file.space,
        java: content.java(number),
        lines: file.lines ?? [],
        mistakes: file.mistakes ?? [],
        say: file.say ?? null,
        // Where the picture's steps come from; backend or server turns it into frames.
        picture: content.problemPicture(number),
      } : null,
      before: progress.before.has(number),
      planned: planned.has(number),
      ...story(progress, number),
    };
  }

  function log(progress, date) {
    const attempts = Object.entries(progress.problems).flatMap(([number, rec]) =>
      rec.attempts.map((a) => ({
        ...a, number: Number(number), title: catalog[number].title, level: catalog[number].level, dateText: longDate(a.date),
      })));
    return {
      date,
      attempts: attempts.sort((a, b) => b.date.localeCompare(a.date)),
      comesBack: comesBack(progress, date),
    };
  }

  // The plan's topic for each coming day, so that the calendar shows what is ahead.
  function ahead(progress, date, until) {
    const topics = new Map();
    let next = progress.days[date]?.planDay ?? 0;
    for (let d = addDays(date, 1); d <= until && next < plan.days.length; d = addDays(d, 1)) {
      if (settingsOn(progress, d).restDays.includes(new Date(d + 'T12:00:00Z').getUTCDay())) continue;
      topics.set(d, plan.days[next].title);
      next += 1;
    }
    return topics;
  }

  const attemptsOn = (progress, date) => Object.entries(progress.problems)
    .flatMap(([number, rec]) => rec.attempts.filter((a) => a.date === date).map((a) => ({ ...a, number: Number(number) })));

  function calendar(progress, date, year) {
    const topics = ahead(progress, date, `${year}-12-31`);
    const solved = new Map();
    for (const [number, rec] of Object.entries(progress.problems)) {
      for (const a of rec.attempts) {
        if (a.result !== 'solved') continue;
        if (!solved.has(a.date)) solved.set(a.date, new Set());
        solved.get(a.date).add(Number(number));
      }
    }
    const days = [];
    for (let d = `${year}-01-01`; d <= `${year}-12-31`; d = addDays(d, 1)) {
      const mark = dayMark(progress, d, date);
      const here = solved.get(d) ?? new Set();
      const parts = (progress.days[d]?.slots ?? []).map((s) => ({
        level: catalog[s.number].level, solved: here.has(s.number) || progress.before.has(s.number),
      }));
      days.push({
        date: d,
        parts,
        state: mark.state,
        madeUp: mark.madeUp,
        total: mark.total,
        topic: topics.get(d) ?? null,
      });
    }
    const dates = Object.keys(progress.days).sort();
    return {
      today: date,
      year,
      firstYear: Number((dates[0] ?? date).slice(0, 4)),
      lastYear: Number(date.slice(0, 4)),
      days,
      streak: streak(progress, date),
      finish: ending(progress, date),
    };
  }

  function oneDay(progress, wanted, date) {
    const mark = dayMark(progress, wanted, date);
    const ticks = attemptsOn(progress, wanted);
    const makeup = progress.makeups?.[wanted];
    const planned = (progress.days[wanted]?.slots ?? []).map((s) => s.number);
    const extra = (makeup?.slots ?? []).map((s) => s.number);
    const numbers = [...new Set([...planned, ...extra, ...ticks.map((t) => t.number)])];
    return {
      date: wanted,
      dateText: new Date(wanted + 'T12:00:00Z').toLocaleDateString('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
      }),
      state: mark.state,
      madeUp: mark.madeUp,
      canMakeUp: mark.state === 'missed' && !makeup && wanted < date,
      problems: numbers.map((number) => {
        const attempt = ticks.filter((t) => t.number === number).at(-1);
        return {
          number,
          title: catalog[number].title,
          level: catalog[number].level,
          extra: extra.includes(number),
          before: progress.before.has(number),
          result: attempt?.result ?? null,
          minutes: attempt ? Math.round(attempt.seconds / 60) : null,
          tries: attempt?.tries ?? null,
          hints: attempt?.hints ?? null,
        };
      }),
    };
  }

  // How each problem solved here was solved: on one's own, with hints, or after the
  // solution had been opened by giving up.
  function help(progress) {
    const count = { alone: 0, hint: 0, after: 0 };
    for (const rec of Object.values(progress.problems)) {
      let seen = false;
      for (const a of rec.attempts) {
        if (a.result === 'gave-up') seen = true;
        else if (a.result === 'solved') count[seen ? 'after' : a.hints ? 'hint' : 'alone'] += 1;
      }
    }
    return count;
  }

  // Every problem of the plan, in groups by topic.
  function problems(progress, date) {
    const all = everyProblem(progress, [], date).filter((h) => h.planned);
    return {
      total: all.length,
      solved: all.filter((h) => h.state === 'solved').length,
      groups: plan.topics.map(([id, name]) => ({
        name,
        problems: all.filter((h) => h.topic === id).map(({ number, title, level, state, before }) => ({ number, title, level, state, before })),
      })).filter((g) => g.problems.length),
    };
  }

  const monday = (date) => addDays(date, -((new Date(date + 'T12:00:00Z').getUTCDay() + 6) % 7));
  const monthText = (month, options) => new Date(month + '-15T12:00:00Z').toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });

  // Columns by month from the first solve to today, at most twelve. With every solve in
  // one month, columns by week; with one week only there is nothing to compare.
  function when(solves, today) {
    const column = (name, sub, full, own) => ({
      name, sub, full, count: own.length,
      levels: Object.fromEntries(['Easy', 'Medium', 'Hard'].map((l) => [l, own.filter((a) => a.level === l).length])),
    });
    if (!solves.length) return null;
    const dates = solves.map((a) => a.date).sort();
    const first = dates[0].slice(0, 7);
    if (first !== dates.at(-1).slice(0, 7)) {
      const months = [];
      for (let m = first; m <= today.slice(0, 7); m = addDays(m + '-28', 7).slice(0, 7)) months.push(m);
      const shown = months.length > 12 ? months.slice(-11) : months;
      const parts = shown.map((m, i) => column(
        monthText(m, { month: 'short' }), i === 0 || m.endsWith('-01') ? m.slice(0, 4) : '',
        monthText(m, { month: 'long', year: 'numeric' }), solves.filter((a) => a.date.startsWith(m))));
      if (shown.length < months.length) {
        parts.unshift({ ...column('Before', '', null, solves.filter((a) => a.date < shown[0])), earlier: true });
      }
      return { unit: 'month', parts };
    }
    if (new Set(dates.map(monday)).size < 2) return null;
    const parts = [];
    for (let w = monday(dates[0]); w <= dates.at(-1); w = addDays(w, 7)) {
      const to = addDays(w, 6);
      parts.push(column(shortDate(w, 'short'), '', `the week of ${longDate(w)}`, solves.filter((a) => a.date >= w && a.date <= to)));
    }
    return { unit: 'week', parts };
  }

  // The numbers behind the charts on Progress. Topics and levels count the plan's
  // problems; the columns by date count every problem.
  function graphs(progress, date) {
    // Every day a problem was solved: the ticks, and for what was brought in the day of
    // the last submission. A hand mark has no submission, so it has no day.
    const dated = [
      ...history.filter((h) => h.solved && h.submissions > 0).map((h) => [h.number, h.last]),
      ...Object.entries(progress.problems).flatMap(([number, rec]) =>
        rec.attempts.filter((a) => a.result === 'solved').map((a) => [Number(number), a.date])),
    ];
    const solves = [...new Map(dated.map(([n, day]) => [`${n} ${day}`, { date: day, level: (catalog[n] ?? historyBy.get(n)).level }])).values()];
    const all = everyProblem(progress, [], date);
    const inPlan = all.filter((h) => h.planned);
    const group = (key, names) => names.map(([id, name]) => {
      const own = inPlan.filter((h) => h[key] === id);
      return { name, solved: own.filter((h) => h.state === 'solved').length, total: own.length };
    }).filter((g) => g.total);
    return {
      date,
      when: when(solves, date),
      topics: group('topic', plan.topics),
      levels: group('level', [['Easy', 'Easy'], ['Medium', 'Medium'], ['Hard', 'Hard']]),
      beyond: all.filter((h) => !h.planned && h.state === 'solved').length,
      help: help(progress),
    };
  }

  return { state, problem, log, calendar, oneDay, problems, graphs };
}

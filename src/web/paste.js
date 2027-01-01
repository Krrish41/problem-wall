// Reads what somebody copied from their own progress page on LeetCode. A row of that
// table is five things: date, "number. title", level, result, number of tries. They may
// be parted by line breaks or tabs. Everything around the rows is skipped, and a half
// row is left out.

const LEVEL = { easy: 'Easy', 'med.': 'Medium', medium: 'Medium', hard: 'Hard' };
const DATE = /^(\d{4})[.\/-](\d{2})[.\/-](\d{2})$/;
const NAME = /^(\d{1,5})\.\s+(\S.{0,198})$/;

export function parsePaste(text) {
  const parts = String(text).split(/[\r\n\t]+/).map((s) => s.trim()).filter(Boolean);
  const found = new Map();
  for (let i = 0; i + 3 < parts.length; i += 1) {
    const date = parts[i].match(DATE);
    const name = parts[i + 1].match(NAME);
    const level = LEVEL[parts[i + 2].toLowerCase()];
    if (!date || !name || !level) continue;
    const result = parts[i + 3];
    const tries = /^\d{1,5}$/.test(parts[i + 4] ?? '') ? Number(parts[i + 4]) : 1;
    const row = {
      number: Number(name[1]), title: name[2], level,
      solved: result === 'Accepted', last: `${date[1]}-${date[2]}-${date[3]}`, submissions: tries,
    };
    if (!row.number) continue;
    // The same problem on two pages counts once; solved wins, then the newer row.
    const seen = found.get(row.number);
    if (!seen || (row.solved && !seen.solved) || (row.solved === seen.solved && row.last > seen.last)) {
      found.set(row.number, row);
    }
  }
  return [...found.values()].sort((a, b) => a.number - b.number);
}

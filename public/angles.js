export const TURN = 2 * Math.PI;

// Where each part starts and how wide it is, in radians clockwise from the top. A part
// has a `count` on a chart; without one all are the same size. A very small share still
// gets room for its two round ends.
export function angles(parts, least = 0.42) {
  const total = parts.reduce((sum, p) => sum + (p.count ?? 1), 0);
  const raw = parts.map((p) => ((p.count ?? 1) / total) * TURN);
  const small = raw.filter((a) => a < least).length;
  const large = raw.filter((a) => a >= least).reduce((sum, a) => sum + a, 0);
  const scale = (TURN - small * least) / large;
  let from = 0;
  return raw.map((a) => {
    const span = a < least ? least : a * scale;
    const at = { from, span };
    from += span;
    return at;
  });
}

/**
 * A still of the data stream, for browsers without WebGL or JavaScript.
 */
function blocks() {
  let seed = 11;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const loose = Array.from({ length: 90 }, () => {
    const size = 5 + next() * 16;
    return { x: next() * 560, y: 20 + next() * 260, size, turn: next() * 90 };
  });
  return loose.map((b) => ({ ...b, x: +b.x.toFixed(1), y: +b.y.toFixed(1), size: +b.size.toFixed(1), turn: +b.turn.toFixed(0) }));
}

const loose = blocks();
const rows = Array.from({ length: 22 * 7 }, (_, i) => ({ x: 660 + Math.floor(i / 7) * 25, y: 68 + (i % 7) * 25 }));

export function StreamPoster() {
  return (
    <svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full">
      {loose.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.size} height={b.size} transform={`rotate(${b.turn} ${b.x} ${b.y})`} className={b.x > 430 ? "fill-flow" : "fill-raw"} opacity={0.75} />
      ))}
      <rect x={606} y={30} width={6} height={240} className="fill-none stroke-flow" />
      {rows.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={19} height={13} className="fill-ready" opacity={0.85} />
      ))}
    </svg>
  );
}

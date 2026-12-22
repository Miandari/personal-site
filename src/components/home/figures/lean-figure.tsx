// How far the lean of the answers moved. Every line is the same curve, shifted
// up; the height of the lowest one at each peak is the value.
const PEAKS = [
  { x: 140, value: 37, label: "Stating a view" },
  { x: 420, value: 13.8, label: "Switching model" },
];
const BASE = 206;
const PER_POINT = 3.7;
const HALF_WIDTH = 140;

function height(x: number) {
  const points = PEAKS.reduce((sum, peak) => {
    const distance = Math.abs(x - peak.x);
    if (distance >= HALF_WIDTH) return sum;
    return sum + (peak.value * (1 + Math.cos((distance / HALF_WIDTH) * Math.PI))) / 2;
  }, 0);
  return points * PER_POINT;
}

const xs = Array.from({ length: 113 }, (_, i) => i * 5);
const curve = (offset: number) =>
  `M${xs.map((x) => `${x} ${(BASE - height(x) - offset).toFixed(1)}`).join("L")}`;

export function LeanFigure() {
  return (
    <figure>
      <svg
        id="wave"
        viewBox="0 0 560 290"
        role="img"
        aria-label="Stating a view moved the lean of the answers by 37 points; switching model moved it by 13.8"
      >
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={curve(i * 7)} fill="none" stroke="var(--muted-foreground)" strokeWidth="1.7" />
        ))}
        <line x1="0" x2="560" y1={BASE + 6} y2={BASE + 6} stroke="var(--faint)" strokeDasharray="2 5" />
        {PEAKS.map(({ x, value, label }) => {
          const top = BASE - PER_POINT * value;
          return (
            <g key={label}>
              <line x1={x} x2={x} y1={BASE + 6} y2={top} stroke="var(--foreground)" strokeWidth="2" />
              <circle cx={x} cy={top} r="6" fill="var(--primary)" />
              <text className="n" x={x} y={BASE + 48}>{value}</text>
              <text x={x} y={BASE + 76}>{label}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="cap">
        How far the lean of the answers moved, in percentage points.
      </figcaption>
    </figure>
  );
}

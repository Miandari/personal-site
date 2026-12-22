type Point = [number, number];

const SCENES: { title: string; alt: string; players: Point[]; fruit: number[]; trash: Point[] }[] = [
  {
    title: "A few clean",
    alt: "A field full of fruit beside a mostly clean river",
    players: [[60, 70], [128, 128], [70, 196], [226, 92], [240, 186]],
    fruit: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19],
    trash: [[222, 38], [250, 138], [214, 232]],
  },
  {
    title: "No one cleans",
    alt: "An almost empty field beside a river full of trash",
    players: [[60, 70], [128, 128], [70, 196], [146, 60], [140, 214]],
    fruit: [4, 17],
    trash: [
      [214, 34], [246, 52], [224, 78], [250, 100], [216, 122], [240, 146],
      [214, 168], [252, 184], [226, 206], [246, 232], [214, 240],
    ],
  },
];

// Fruit grows in four loose rows of five; the numbers above are places in them.
const place = (n: number): Point => [
  26 + (n % 5) * 36 + (n % 2) * 6,
  36 + Math.floor(n / 5) * 62 + (n % 3) * 7,
];

export function CleanUpFigure() {
  return (
    <figure>
      <div className="prints" id="fields">
        {SCENES.map(({ title, alt, players, fruit, trash }) => (
          <div key={title}>
            <h4>{title}</h4>
            <svg viewBox="0 0 280 288" role="img" aria-label={alt}>
              <rect
                x="1" y="1" width="278" height="262" rx="14"
                fill="none" stroke="var(--border)" strokeWidth="2"
              />
              <path
                className="river"
                d="M194 2q-12 33 0 65t0 65 0 65 0 65H265a14 14 0 0 0 14-14V16a14 14 0 0 0-14-14Z"
              />
              {fruit
                .map(place)
                .filter(([x, y]) => players.every((p) => Math.hypot(p[0] - x, p[1] - y) >= 22))
                .map(([x, y]) => (
                  <circle key={`${x} ${y}`} cx={x} cy={y} r="6" fill="var(--primary)" />
                ))}
              {trash.map(([x, y]) => (
                <path
                  key={`${x} ${y}`}
                  d={`M${x - 5} ${y - 5}l10 10m0-10l-10 10`}
                  stroke="var(--muted-foreground)"
                  strokeWidth="2.6"
                />
              ))}
              {players.map(([x, y]) => (
                <circle
                  key={`${x} ${y}`}
                  cx={x} cy={y} r="13"
                  fill="var(--dot)" stroke="var(--foreground)" strokeWidth="2"
                />
              ))}
              <text x="96" y="284">field</text>
              <text x="237" y="284">river</text>
            </svg>
          </div>
        ))}
      </div>
      <figcaption className="cap">
        Fruit grows back only while the river is clean, and no one can eat while cleaning.
      </figcaption>
    </figure>
  );
}

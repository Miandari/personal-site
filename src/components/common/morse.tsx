// A message drawn the way the CV draws it (cv/cvtalk.sty): Morse code as small
// sound bars. A dot is one short bar, a dash is three bars that swell.
const CODE: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..",
  J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.",
  S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
};
export const BAR = 1.5;
const HEIGHT = 15;
// Space before the next bar, by what it separates.
const GAP = { bar: 1, sign: 3.5, letter: 8, word: 15 };

export function morseBars(text: string) {
  const bars: { x: number; height: number }[] = [];
  let end = 0;
  let gap = 0;
  const add = (height: number) => {
    bars.push({ x: end + gap, height });
    end += gap + BAR;
  };
  for (const letter of text.toUpperCase()) {
    if (letter === " ") {
      gap = GAP.word;
      continue;
    }
    for (const sign of CODE[letter] ?? "") {
      if (sign === ".") {
        add(5);
      } else {
        add(9);
        gap = GAP.bar;
        add(HEIGHT);
        add(9);
      }
      gap = GAP.sign;
    }
    gap = GAP.letter;
  }
  return { bars, width: end };
}

export function Morse({ text, className }: { text: string; className?: string }) {
  const { bars, width } = morseBars(text);
  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${HEIGHT}`}
      width={width}
      height={HEIGHT}
      fill="currentColor"
      aria-hidden="true"
    >
      {bars.map(({ x, height }) => (
        <rect key={x} x={x} y={(HEIGHT - height) / 2} width={BAR} height={height} />
      ))}
    </svg>
  );
}

// Drawn on the edge where one section ends and the next begins, as on the CV: me on
// the left, you on the right, and the next section's name on its way between us.
export function MessageLine({ text }: { text: string }) {
  return (
    <div className="in msg" aria-hidden="true">
      <i />
      <hr />
      <Morse text={text} />
      <hr />
      <i />
    </div>
  );
}

"use client";

import { useState } from "react";

const EMOTIONS = [
  { key: "anger", label: "Anger", color: "var(--anger)" },
  { key: "happiness", label: "Happiness", color: "var(--happy)" },
  { key: "other", label: "Other", color: "var(--faint)" },
] as const;
type Emotion = (typeof EMOTIONS)[number]["key"];

// Percent of the emotional posts by the same 602 accounts.
const PLATFORMS: { name: string; share: Record<Emotion, number> }[] = [
  { name: "X", share: { anger: 46, happiness: 38, other: 16 } },
  { name: "Instagram", share: { anger: 35, happiness: 51, other: 14 } },
];

const RINGS = 17;

// On every ring an emotion takes its share of the full turn, so its share of the
// print's area is its share of the posts. Anger is jagged, happiness wavy.
function arc(emotion: Emotion, radius: number, start: number, length: number) {
  const gap = Math.min(0.12, 3.5 / radius);
  const steps = Math.max(4, Math.round((length * radius) / (emotion === "anger" ? 6 : 3)));
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const angle = start + gap + ((length - 2 * gap) * i) / steps;
    const wobble =
      emotion === "anger" ? (i % 2 ? 2.1 : -2.1) : emotion === "happiness" ? 1.6 * Math.sin(angle * 9) : 0;
    const r = radius + wobble + radius * 0.035 * Math.sin(3 * angle + 1);
    return `${(r * Math.cos(angle)).toFixed(1)} ${(r * Math.sin(angle) * 1.16).toFixed(1)}`;
  });
  return `M${points.join("L")}`;
}

function print(share: Record<Emotion, number>) {
  return Array.from({ length: RINGS }, (_, ring) => {
    let start = -1.1 - ring * 0.085;
    return EMOTIONS.map(({ key, color }) => {
      const length = (share[key] / 100) * Math.PI * 2;
      const d = arc(key, 9 + ring * 8, start, length);
      start += length;
      return { id: `${ring}-${key}`, emotion: key, color, d };
    });
  }).flat();
}

const PRINTS = PLATFORMS.map((platform) => ({ ...platform, paths: print(platform.share) }));

export function FingerprintsFigure() {
  // Clicking an emotion fades the other two in both prints.
  const [picked, setPicked] = useState<Emotion | null>(null);

  return (
    <figure>
      <div className="prints">
        {PRINTS.map(({ name, share, paths }) => (
          <div key={name}>
            <h4>{name}</h4>
            <svg
              viewBox="-150 -172 300 344"
              role="img"
              aria-label={`${name}: ${EMOTIONS.map((e) => `${e.label} ${share[e.key]}%`).join(", ")}`}
            >
              {paths.map(({ id, emotion, color, d }) => (
                <path
                  key={id}
                  d={d}
                  stroke={color}
                  strokeWidth={emotion === "other" ? 2.6 : 3}
                  strokeDasharray={emotion === "other" ? ".1 7" : undefined}
                  style={{ opacity: !picked || picked === emotion ? 1 : 0.16 }}
                />
              ))}
            </svg>
            {EMOTIONS.map(({ key, label, color }) => (
              <button
                key={key}
                type="button"
                aria-pressed={picked === key}
                onClick={() => setPicked(picked === key ? null : key)}
                style={{ "--k": color } as React.CSSProperties}
              >
                <i />
                {label}
                <b>{share[key]}%</b>
              </button>
            ))}
          </div>
        ))}
      </div>
      <figcaption className="cap">
        Emotional posts by the same 602 accounts on X and Instagram. The share of each print in a
        color is that emotion&rsquo;s share of the posts.
      </figcaption>
    </figure>
  );
}

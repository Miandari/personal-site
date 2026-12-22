import type { Medium } from "@/types";

export const MEDIUM_LABEL: Record<Medium, string> = {
  social: "Social media",
  llm: "LLMs",
  game: "Games",
};

const social = [[6, 15], [13, 6], [24, 5], [25, 16], [15, 17]];
const game = [[15, 2.7], [23.5, 8.5], [20.5, 18.3], [9.5, 18.3], [6.5, 8.5]];

// A small picture of how people are connected in each setting.
export function MediumGlyph({ medium }: { medium: Medium }) {
  return (
    <svg className="gl" viewBox="0 0 30 22" aria-hidden="true">
      {medium === "social" && (
        <>
          <path
            d="M6 15 13 6 24 5 25 16 15 17ZM13 6 15 17M13 6 25 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            opacity=".7"
          />
          {social.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="3" fill="currentColor" />
          ))}
        </>
      )}
      {medium === "llm" && (
        <>
          <path d="M7 11H20" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7" cy="11" r="4" fill="currentColor" />
          <rect x="18" y="6.5" width="9" height="9" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
        </>
      )}
      {medium === "game" && (
        <>
          <circle cx="15" cy="11" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          {game.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="2.4" fill="currentColor" />
          ))}
        </>
      )}
    </svg>
  );
}

export function MediumTag({ medium }: { medium: Medium }) {
  return (
    <p className="tag">
      <MediumGlyph medium={medium} />
      {MEDIUM_LABEL[medium]}
    </p>
  );
}

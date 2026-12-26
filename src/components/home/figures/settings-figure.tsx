"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { BAR, morseBars } from "@/components/common/morse";
import { SETTINGS } from "@/lib/constants";
import type { Medium } from "@/types";
import { MediumGlyph } from "../medium-glyph";

// The same twelve people take three arrangements. The first point is "You".
type Point = [number, number];

const round = (n: number) => Math.round(n * 10) / 10;

const SOCIAL: Point[] = [
  [238, 262], [112, 118], [214, 62], [322, 112], [92, 250], [160, 352],
  [296, 362], [398, 336], [432, 212], [492, 86], [548, 222], [508, 344],
];
// Pairs in a 4 by 3 grid; the numbers are grid cells.
const LLM: Point[] = [5, 0, 1, 2, 4, 6, 8, 9, 3, 7, 10, 11].map((cell) => [
  52 + (cell % 4) * 146,
  92 + Math.floor(cell / 4) * 132,
]);
// Around the pot, like hours on a clock.
const POT: Point = [300, 206];
const GAME: Point[] = [6, 9, 10, 11, 8, 7, 5, 4, 1, 0, 2, 3].map((hour) => {
  const angle = (hour * Math.PI) / 6;
  return [round(POT[0] + 158 * Math.sin(angle)), round(POT[1] - 158 * Math.cos(angle))];
});
const POINTS: Record<Medium, Point[]> = { social: SOCIAL, llm: LLM, game: GAME };

const FRIENDS = [
  [0, 4], [0, 5], [0, 6], [1, 2], [1, 4], [1, 3], [2, 3], [3, 9],
  [9, 10], [7, 8], [6, 7], [10, 11], [7, 11], [4, 5],
];
// How your post travels: a friend, then a stranger, then strangers to them.
const SHARED = [0, 3, 8, 10];
// Widths of the three lines in each person's answer.
const ANSWERS = [
  [26, 14, 20], [16, 26, 10], [22, 22, 14], [12, 18, 26], [26, 20, 12], [20, 10, 24],
  [14, 26, 18], [24, 16, 8], [18, 24, 20], [26, 12, 16], [10, 22, 24], [20, 18, 12],
];
const TAKERS = [2, 5, 8, 10];

const MOTION = "(prefers-reduced-motion: no-preference)";
function useMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = matchMedia(MOTION);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => matchMedia(MOTION).matches,
    () => false
  );
}

function Line({ from, to, className }: { from: Point; to: Point; className: string }) {
  return <line className={className} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} />;
}

function Traveller({
  path,
  seconds,
  delay = 0,
  radius = 5,
  className = "mv",
}: {
  path: Point[];
  seconds: number;
  delay?: number;
  radius?: number;
  className?: string;
}) {
  const timing = { dur: `${seconds}s`, begin: `${round(delay)}s`, repeatCount: "indefinite" };
  return (
    <circle className={className} r={radius} opacity="0">
      <animateMotion {...timing} path={`M${path.map((p) => p.join(" ")).join("L")}`} />
      <animate {...timing} attributeName="opacity" values="0;1;1;0" keyTimes="0;.06;.92;1" />
    </circle>
  );
}

// A message in Morse on its way along a path. Every bar follows the path itself, so
// the message bends around corners. Paths start and end behind a person or a model,
// which hides the bars as they set off and arrive.
function Signal({
  text,
  path,
  seconds,
  delay = 0,
  during = [0, 1],
  size = 1,
  className,
}: {
  text: string;
  path: Point[];
  seconds: number;
  delay?: number;
  // The part of each round spent travelling; the rest is spent waiting, out of sight.
  during?: [number, number];
  size?: number;
  className: string;
}) {
  const { bars, width } = morseBars(text);
  const length = path
    .slice(1)
    .reduce((sum, p, i) => sum + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0);
  const speed = length / (seconds * (during[1] - during[0]));
  const rightward = path[path.length - 1][0] > path[0][0];
  return (
    <g className={className}>
      {bars.map(({ x, height }) => {
        // Whichever way it travels, it reads from left to right.
        const behind = ((rightward ? width - x : x) * size) / speed;
        return (
          <rect
            key={x}
            x={(-BAR * size) / 2}
            y={(-height * size) / 2}
            width={BAR * size}
            height={height * size}
          >
            <animateMotion
              path={`M${path.map((p) => p.join(" ")).join("L")}`}
              dur={`${seconds}s`}
              begin={`${(delay + behind - 2 * seconds).toFixed(3)}s`}
              repeatCount="indefinite"
              rotate="auto"
              calcMode="linear"
              keyPoints="0;0;1;1"
              keyTimes={`0;${during[0]};${during[1]};1`}
            />
          </rect>
        );
      })}
    </g>
  );
}

function SocialLayer({ motion }: { motion: boolean }) {
  const path = SHARED.map((i) => SOCIAL[i]);
  return (
    <g className="lay social">
      {FRIENDS.map(([a, b]) => (
        <Line key={`${a}-${b}`} from={SOCIAL[a]} to={SOCIAL[b]} className="e" />
      ))}
      {SOCIAL.map((p, i) => {
        // People you don't see: everyone has a few others around them.
        if (i === 0 || i === 8) return null;
        const outward = Math.atan2(p[1] - 215, p[0] - 310);
        return [-0.55, 0, 0.55].slice(0, (i % 3) + 1).map((turn, j) => {
          const reach = 40 + j * 5;
          const q: Point = [
            round(p[0] + reach * Math.cos(outward + turn)),
            round(p[1] + reach * Math.sin(outward + turn)),
          ];
          return (
            <g key={`${i}-${j}`}>
              <Line from={p} to={q} className="e" />
              <circle className="a" cx={q[0]} cy={q[1]} r="4" />
            </g>
          );
        });
      })}
      {path.slice(1).map((p, i) => (
        <Line key={i} from={path[i]} to={p} className="h" />
      ))}
      {motion && (
        <>
          <Signal text="hi" path={path} seconds={5} size={1.6} className="mv" />
          <Signal text="hi" path={path} seconds={5} delay={2.5} size={1.6} className="mv" />
        </>
      )}
      <g transform="translate(300 196)">
        <rect className="cd" width="56" height="42" rx="8" />
        <rect className="b2" x="9" y="10" width="36" height="4" rx="2" />
        <rect className="b" x="9" y="19" width="26" height="4" rx="2" />
        <path
          className="b"
          transform="translate(14 33)"
          d="M0 3.5C-5-.5-3-4.5 0-2 3-4.5 5-.5 0 3.5Z"
        />
        <rect className="b2" x="22" y="31" width="14" height="4" rx="2" />
      </g>
      <text x="328" y="256">your post</text>
      <g transform="translate(428 122)">
        <rect className="cd" width="64" height="54" rx="8" />
        <rect className="b2" x="9" y="10" width="44" height="4" rx="2" />
        <rect className="cd" x="9" y="20" width="46" height="25" rx="5" />
        <rect className="b" x="15" y="27" width="32" height="4" rx="2" />
        <rect className="b" x="15" y="35" width="20" height="4" rx="2" />
      </g>
      <text x="490" y="258">quoted to strangers</text>
      <text className="y" x="204" y="246">You</text>
    </g>
  );
}

function LlmLayer({ motion }: { motion: boolean }) {
  return (
    <g className="lay llm">
      {LLM.map(([x, y], i) => {
        const model = x + 66;
        return (
          <g key={i}>
            <Line from={[x + 14, y]} to={[model - 13, y]} className={i ? "e" : "h"} />
            {/* U for you, then A for the AI. */}
            {motion && i % 3 === 0 && (
              <>
                <Signal
                  text="u"
                  path={[[x, y], [model, y]]}
                  seconds={3}
                  delay={i * 0.23}
                  during={[0, 0.42]}
                  size={1.2}
                  className={i ? "a" : "mv"}
                />
                <Signal
                  text="a"
                  path={[[model, y], [x, y]]}
                  seconds={3}
                  delay={i * 0.23}
                  during={[0.5, 0.92]}
                  size={1.2}
                  className={i ? "a" : "reply"}
                />
              </>
            )}
            <rect className="m" x={model - 13} y={y - 13} width="26" height="26" rx="7" />
            <rect className="cd" x={x - 13} y={y - 46} width="26" height="22" rx="7" />
            <text className="q" x={x} y={y - 30}>?</text>
            <rect className="cd" x={model - 20} y={y - 54} width="40" height="32" rx="6" />
            {ANSWERS[i].map((width, j) => (
              <rect
                key={j}
                className={(i * 5 + j * 3) % 7 < 4 ? "b" : "b2"}
                x={model - 13}
                y={y - 47 + j * 8}
                width={width}
                height="4"
                rx="2"
              />
            ))}
          </g>
        );
      })}
      <text className="y" x={LLM[0][0] - 6} y={LLM[0][1] + 34}>You</text>
      <text x={LLM[0][0] + 75} y={LLM[0][1] + 33}>your model</text>
    </g>
  );
}

function GameLayer({ motion }: { motion: boolean }) {
  return (
    <g className="lay game">
      {GAME.map(([x, y], i) => {
        const at = (r: number): Point => [
          round(POT[0] + ((x - POT[0]) / 158) * r),
          round(POT[1] + ((y - POT[1]) / 158) * r),
        ];
        const takes = TAKERS.includes(i);
        const coin = takes ? "out" : "mv";
        const [rim, person, middle] = [at(72), at(143), at(108)];
        return (
          <g key={i}>
            <Line from={rim} to={person} className={i ? "e" : "h"} />
            {motion ? (
              <Traveller
                path={takes ? [rim, person] : [person, rim]}
                seconds={3.6}
                delay={(i * 0.7) % 3.6}
                radius={6}
                className={coin}
              />
            ) : (
              <circle className={coin} cx={middle[0]} cy={middle[1]} r="6" />
            )}
          </g>
        );
      })}
      <circle className="rule" cx={POT[0]} cy={POT[1]} r="70" />
      <clipPath id="pot">
        <circle cx={POT[0]} cy={POT[1]} r="50" />
      </clipPath>
      <circle className="m" cx={POT[0]} cy={POT[1]} r="50" />
      <g clipPath="url(#pot)">
        <path
          className="b water"
          opacity=".55"
          d="M230 190q17-8 35 0t35 0 35 0 35 0V300H230Z"
        />
      </g>
      <circle
        cx={POT[0]}
        cy={POT[1]}
        r="50"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2"
      />
      <text className="q" x={POT[0]} y={POT[1] + 5} style={{ fontSize: 15 }}>shared pot</text>
      <text className="y" x="334" y={GAME[0][1] + 6}>You</text>
      <g className="key" transform="translate(44 24)">
        <circle className="mv" r="6" />
        <text x="14" y="5">puts in</text>
        <circle className="out" cy="26" r="6" />
        <text x="14" y="31">takes out</text>
        <path className="rule" d="M-8 52H8" />
        <text x="14" y="57">the rules</text>
      </g>
    </g>
  );
}

export function SettingsFigure() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const motion = useMotion();
  const { medium, title, text, links } = SETTINGS[index];

  function onKeyDown(event: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = (index + step + SETTINGS.length) % SETTINGS.length;
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <figure>
      <div className="tabs" role="tablist" aria-label="Setting">
        {SETTINGS.map((setting, i) => (
          <button
            key={setting.medium}
            ref={(element) => {
              tabs.current[i] = element;
            }}
            type="button"
            role="tab"
            id={`tab-${setting.medium}`}
            aria-controls="setting"
            aria-selected={i === index}
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            onKeyDown={onKeyDown}
          >
            <MediumGlyph medium={setting.medium} />
            {setting.label}
          </button>
        ))}
      </div>
      <svg
        id="fig"
        viewBox="0 0 600 420"
        data-medium={medium}
        role="img"
        aria-label="You and eleven other people, connected differently in each setting"
      >
        <SocialLayer motion={motion} />
        <LlmLayer motion={motion} />
        <GameLayer motion={motion} />
        {POINTS[medium].map(([x, y], i) => (
          <g key={i} className={i ? "p" : "p you"} style={{ transform: `translate(${x}px, ${y}px)` }}>
            <circle r="13" />
          </g>
        ))}
      </svg>
      <div className="pan" id="setting" role="tabpanel" aria-labelledby={`tab-${medium}`}>
        <p>
          <b>{title}</b>
          {text}
        </p>
        {links.length > 0 && (
          <div className="links">
            {links.map(({ label, href }) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </figure>
  );
}

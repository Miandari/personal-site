// Each project shown in use. In the conversations a circle is the person and a
// square is the model.

export function KnowledgeBaseFigure() {
  return (
    <figure>
      <div className="sc sp">
        <div className="talk">
          <p className="u">What do I know about agent memory?</p>
          <p>Found 5 pages. Your main page links to 3 sources.</p>
          <p className="u">Add the key insight from this conversation.</p>
          <p className="k">Saved. Also found 2 similar pages you might want to link.</p>
        </div>
        <svg
          viewBox="0 0 280 236"
          role="img"
          aria-label="A new page joins the wiki, linked to the agent memory page and suggested for two others"
        >
          <path
            d="M130 104 60 44M130 104 48 120M130 104 74 186"
            stroke="var(--faint)" strokeWidth="1.5" opacity=".7"
          />
          <path d="M130 104 214 160" stroke="var(--primary)" strokeWidth="2.5" />
          <path
            d="M214 160 236 74M214 160 168 206"
            stroke="var(--primary)" strokeWidth="1.7" strokeDasharray="3 5"
          />
          <g fill="var(--card)" stroke="var(--foreground)" strokeWidth="2">
            {[[47, 28], [35, 104], [61, 170], [223, 58], [155, 190]].map(([x, y]) => (
              <rect key={x} x={x} y={y} width="26" height="32" rx="5" />
            ))}
          </g>
          <rect x="114" y="84" width="32" height="40" rx="6" fill="var(--foreground)" />
          <rect x="199" y="141" width="30" height="38" rx="6" fill="var(--primary)" />
          <text x="112" y="73">agent memory</text>
          <text className="new" x="214" y="199">new page</text>
        </svg>
      </div>
    </figure>
  );
}

const TOPICS = [
  { topic: "What happened", covered: true },
  { topic: "Who was involved", covered: true },
  { topic: "How it felt", covered: false },
  { topic: "What helped", covered: false },
];

export function InterviewerFigure() {
  return (
    <figure>
      <div className="sc sp">
        <div className="talk">
          <p>I&rsquo;d like to hear about a recent conversation you had with someone. What happened?</p>
          <p className="u">My sister called after a bad day at work. I mostly just listened.</p>
          <p className="k">What told you that listening was what she needed?</p>
        </div>
        <div className="side">
          <h4>Topics to cover</h4>
          <ul>
            {TOPICS.map(({ topic, covered }) => (
              <li key={topic} className={covered ? "ok" : undefined}>
                {topic}
                {covered && <span className="sr-only"> (covered)</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="cap">Example exchange, written for this page.</figcaption>
    </figure>
  );
}

const DAYS = 19;
const PLAYERS = [
  { name: "Mostafa", streak: 18, points: 52 },
  { name: "sarahm", streak: 16, points: 47 },
  { name: "mikechen", streak: 14, points: 43 },
  { name: "emmarodriguez", streak: 12, points: 38 },
  { name: "athompson", streak: 10, points: 34 },
];

export function GritfulFigure() {
  return (
    <figure>
      <div className="sc">
        <p className="lbh">Leaderboard</p>
        {PLAYERS.map(({ name, streak, points }, i) => (
          <div key={name} className={i ? "lb" : "lb me"}>
            <span>{name}</span>
            <span className="dd" role="img" aria-label={`${streak} day streak`}>
              {Array.from({ length: DAYS }, (_, day) => (
                <i key={day} className={day < streak ? undefined : "n"} />
              ))}
            </span>
            <b>{points}</b>
          </div>
        ))}
      </div>
      <figcaption className="cap">
        Demo data. Each dot is a day in the current streak, and the number is points.
      </figcaption>
    </figure>
  );
}

// Bar heights of the two stretches of speech.
const SAID = [8, 18, 30, 16, 24, 38, 22, 12, 26, 34, 18, 10];
const ANSWERED = [10, 24, 16, 32, 20, 12, 28, 38, 24, 14, 20, 8];

export function VoiceAgentFigure() {
  return (
    <figure>
      <div className="sc voice">
        <svg
          viewBox="0 0 400 176"
          role="img"
          aria-label="A person speaks to a model, and the model answers out loud"
        >
          <path
            d="M44 60V46H356V60M356 116V130H44V116"
            fill="none" stroke="var(--border)" strokeWidth="1.5"
          />
          {[
            { bars: SAID, y: 46, color: "var(--primary)" },
            { bars: ANSWERED, y: 130, color: "var(--foreground)" },
          ].map(({ bars, y, color }) => (
            <g key={y}>
              <rect x="142" y={y - 22} width="116" height="44" fill="var(--card)" />
              {bars.map((height, i) => (
                <rect
                  key={i}
                  x={152 + i * 8.5} y={y - height / 2} width="3" height={height}
                  rx="1.5" fill={color}
                />
              ))}
            </g>
          ))}
          <circle cx="44" cy="88" r="22" fill="var(--primary)" />
          <rect x="334" y="66" width="44" height="44" rx="8" fill="var(--foreground)" />
          <text x="200" y="14" textAnchor="middle">you speak</text>
          <text x="200" y="170" textAnchor="middle">it answers</text>
        </svg>
      </div>
    </figure>
  );
}

const CLAIMS = [
  { claim: "The library opens in May.", stated: true },
  { claim: "It is open late on weekdays.", stated: true },
  { claim: "Entry is free.", stated: false },
];

export function SmallModelsFigure() {
  return (
    <figure>
      <div className="sc sp">
        <div>
          <h4 className="lbh">Text</h4>
          <p>
            The new library opens in May. On weekdays it will stay open until ten at night, so people
            can come after work.
          </p>
        </div>
        <div className="side">
          <h4>Does it say this?</h4>
          <ul>
            {CLAIMS.map(({ claim, stated }) => (
              <li key={claim} className={stated ? "ok" : undefined}>
                <span>
                  {claim} <b>{stated ? "Yes" : "No"}</b>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="cap">What the claim model does. Example written for this page.</figcaption>
    </figure>
  );
}

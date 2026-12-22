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

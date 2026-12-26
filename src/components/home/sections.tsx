import Image from "next/image";
import Link from "next/link";
import { Morse } from "@/components/common/morse";
import { SmartLink } from "@/components/common/smart-link";
import { SocialLinks } from "@/components/common/social-links";
import {
  CONTACT_CONTENT,
  EDUCATION_CONTENT,
  EXPERIENCE_CONTENT,
  PROJECTS,
  RESEARCH,
  RESEARCH_INTRO,
  SITE_CONFIG,
  SOCIAL_LINKS,
} from "@/lib/constants";
import { formatDate, UPDATES } from "@/lib/updates";
import type { LabelledLink, Work } from "@/types";
import { CleanUpFigure } from "./figures/clean-up-figure";
import { FingerprintsFigure } from "./figures/fingerprints-figure";
import { LeanFigure } from "./figures/lean-figure";
import {
  GritfulFigure,
  InterviewerFigure,
  KnowledgeBaseFigure,
  SmallModelsFigure,
  VoiceAgentFigure,
} from "./figures/project-figures";
import { MediumGlyph } from "./medium-glyph";
import { WorkPanels } from "./work-panels";

const HOMEPAGE_UPDATES = 4;

const FIGURES: Record<string, React.ComponentType> = {
  "llm-tailoring": LeanFigure,
  "emotional-fingerprints": FingerprintsFigure,
  "clean-up-game": CleanUpFigure,
  "knowledge-base": KnowledgeBaseFigure,
  gritful: GritfulFigure,
  interviewer: InterviewerFigure,
  "voice-agent": VoiceAgentFigure,
  "small-open-models": SmallModelsFigure,
};

function Links({ links }: { links?: LabelledLink[] }) {
  if (!links?.length) return null;
  return (
    <div className="links">
      {links.map(({ label, href }) => (
        <SmartLink key={label} href={href}>
          {label}
        </SmartLink>
      ))}
    </div>
  );
}

export function Updates() {
  return (
    <section className="band" id="updates">
      <div className="in">
        <h2>Updates</h2>
        <ul className="tl">
          {UPDATES.slice(0, HOMEPAGE_UPDATES).map(({ date, title, description, links }) => (
            <li key={`${date} ${title}`}>
              <time className="mono" dateTime={date}>
                {formatDate(date)}
              </time>
              <h3>{title}</h3>
              <p>{description}</p>
              <Links links={links} />
            </li>
          ))}
        </ul>
        {UPDATES.length > HOMEPAGE_UPDATES && (
          <p className="all">
            <Link href="/updates">All updates</Link>
          </p>
        )}
      </div>
    </section>
  );
}

function Authors({ authors }: { authors: string }) {
  const [before, after] = authors.split(SITE_CONFIG.name);
  return (
    <p className="au">
      {before}
      {after !== undefined && <b>{SITE_CONFIG.name}</b>}
      {after}
    </p>
  );
}

function Study({ work }: { work: Work }) {
  const Figure = FIGURES[work.id];
  return (
    <article className="study it" id={work.id}>
      {Figure && <Figure />}
      <h4>{work.title}</h4>
      <p className="mono">{work.status}</p>
      <p className="d">{work.description}</p>
      {work.authors && <Authors authors={work.authors} />}
      {work.note && <p className="au">{work.note}</p>}
      <Links links={work.links} />
    </article>
  );
}

export function Research() {
  return (
    <section className="in work" id="research">
      <h2>Research</h2>
      <div className="pair intro">
        <p className="lead">{RESEARCH_INTRO.lead}</p>
        <div>
          {RESEARCH_INTRO.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
      {RESEARCH.map(({ id, medium, title, text, works }) => (
        <section className="pair theme" id={id} key={id}>
          <div className="goal">
            <h3>
              <MediumGlyph medium={medium} />
              {title}
            </h3>
            <p>{text}</p>
          </div>
          <WorkPanels works={works.map(({ id, short }) => ({ id, short }))}>
            {works.map((work) => (
              <Study key={work.id} work={work} />
            ))}
          </WorkPanels>
        </section>
      ))}
    </section>
  );
}

export function Projects() {
  return (
    <section className="band" id="projects">
      <div className="in">
        <h2>Projects</h2>
        {PROJECTS.map((item) => {
          const Figure = FIGURES[item.id];
          return (
            <article className="tool it" id={item.id} key={item.id}>
              <div>
                <h3>{item.title}</h3>
                <p className="mono">{item.tags.join(", ")}</p>
                <p className="d">{item.description}</p>
                <Links links={item.links} />
              </div>
              {Figure && <Figure />}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function CvRow({
  id,
  title,
  content,
  links,
}: {
  id: string;
  title: string;
  content: { subtitle: string; paragraphs: string[] };
  links: LabelledLink[];
}) {
  return (
    <div className="cv" id={id}>
      <div>
        <h2>{title}</h2>
        <p className="mono">{content.subtitle}</p>
      </div>
      <div>
        {content.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <Links links={links} />
      </div>
    </div>
  );
}

export function Background() {
  const cv = { label: "View CV", href: SITE_CONFIG.cvPath };
  return (
    <section className="in work">
      <CvRow
        id="experience"
        title="Experience"
        content={EXPERIENCE_CONTENT}
        links={[{ label: "View LinkedIn", href: SOCIAL_LINKS.linkedin }, cv]}
      />
      <CvRow id="education" title="Education" content={EDUCATION_CONTENT} links={[cv]} />
    </section>
  );
}

export function Contact() {
  return (
    <footer id="contact">
      <div className="in">
        <div className="duo" aria-hidden="true">
          <Image src={SITE_CONFIG.headshotPath} alt="" width={104} height={104} />
          <div className="wire">
            <Morse text="hello" className="sent" />
            <Morse text="hey" className="answer" />
          </div>
          <i />
          <span>Me</span>
          <span>You</span>
        </div>
        <h2>Get in Touch</h2>
        <p className="p">{CONTACT_CONTENT}</p>
        <a className="btn f" href={`mailto:${SITE_CONFIG.email}`}>
          Send Email
        </a>
        <p className="em">
          <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
        </p>
        <div className="soc">
          <SocialLinks />
        </div>
        <p className="ft">
          © {new Date().getFullYear()} {SITE_CONFIG.name}
        </p>
      </div>
    </footer>
  );
}

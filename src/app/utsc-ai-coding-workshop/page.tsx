import type { Metadata } from "next";
import { SETUP, WORKSHOP } from "./content";
import { LinkCard } from "./link-card";
import { PART_TWO } from "./part-2/content";

const description = `${WORKSHOP.tagline} A two-hour, hands-on workshop on ${WORKSHOP.details[0].value}.`;

export const metadata: Metadata = {
  title: { absolute: WORKSHOP.title },
  description,
  alternates: { canonical: `/${WORKSHOP.slug}` },
  openGraph: {
    type: "website",
    url: `/${WORKSHOP.slug}`,
    title: WORKSHOP.title,
    description,
  },
  twitter: { card: "summary", title: WORKSHOP.title, description },
};

export default function WorkshopPage() {
  return (
    <main className="relative flex-1">
      <section className="mx-auto grid max-w-[1224px] items-center gap-14 px-6 pt-10 pb-20 md:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-28">
        <div>
          <h1
            className="mb-4 text-4xl font-semibold leading-[1.05] md:text-[3.25rem]"
          >
            {WORKSHOP.title}
          </h1>
          <p
            className="mb-8 text-xl text-balance text-muted-foreground"
          >
            {WORKSHOP.tagline}
          </p>
          <dl
            className="mb-10 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5"
          >
            {WORKSHOP.details.map(({ label, value }) => (
              <div key={label} className="contents">
                <dt className="pt-0.5 font-mono text-sm text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div
            className="grid max-w-xl gap-4"
          >
            <p className="rounded-xl bg-muted px-5 py-4">
              {WORKSHOP.pastNote}
            </p>
            <LinkCard
              href={`/${WORKSHOP.slug}/${SETUP.slug}`}
              title="Laptop setup"
              description="What to install, which coding agent plan to get, and the workshop files."
            />
            <LinkCard
              href={`/${WORKSHOP.slug}/${PART_TWO.slug}`}
              title={`Part two: ${PART_TWO.title.toLowerCase()}`}
              description="The data and the prompts for the hands-on part."
            />
          </div>
        </div>

        <div
          className="lg:pl-6"
        >
          <h2 className="mb-7 text-3xl font-semibold">
            What we covered
          </h2>
          <ul className="space-y-6 border-l-[1.5px] border-foreground/40 pl-8">
            {WORKSHOP.topics.map((topic) => (
              <li key={topic} className="relative text-lg leading-snug">
                <span
                  aria-hidden="true"
                  className="absolute -left-[calc(2rem+7.75px)] top-1.5 size-3.5 rounded-full border-2 border-foreground bg-background"
                />
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

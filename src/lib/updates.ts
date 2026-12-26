import type { Update } from "@/types";

// To add an update, copy this into the list. The site sorts by date, newest
// first, and the homepage shows the latest four. Links are optional.
//
//   {
//     date: "2027-01-31",
//     title: "What happened",
//     description: "One sentence about it.",
//     links: [{ label: "Paper", href: "https://..." }],
//   },
const entries: Update[] = [
  {
    date: "2026-12-26",
    title: "Clean Up is playable in the browser",
    description:
      "Play with computer players you choose, or send friends a link and play together.",
    links: [
      { label: "Play", href: "https://cleanup.miandari.dev" },
      { label: "Code", href: "https://github.com/Miandari/river-commons-game" },
    ],
  },
  {
    date: "2026-12-17",
    title: "New preprint on how LLMs tailor political information",
    description:
      "Six LLMs gave different answers to the same policy questions depending on the user’s political views, whether stated or inferred.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2612.29217" },
      { label: "Summary page", href: "/claim_tailoring" },
      { label: "Code", href: "https://github.com/Miandari/llm-claim-tailoring" },
      { label: "Hugging Face", href: "https://huggingface.co/papers/2612.29217" },
    ],
  },
  {
    date: "2026-12-14",
    title: "New preprint on political anger across X, Bluesky and Instagram",
    description:
      "On average, the same accounts were angrier on X and happier on Instagram.",
    links: [
      { label: "Paper", href: "https://doi.org/10.31234/fku7m" },
      { label: "Summary page", href: "/emotional_fingerprints" },
      { label: "Code", href: "https://github.com/Miandari/social-media-emotional-fingerprints" },
    ],
  },
  {
    date: "2026-12-14",
    title: "Blog post: Are we doomed to rage online about politics?",
    description:
      "A shorter, less formal version of the preprint on political anger.",
    links: [
      { label: "Read on Substack", href: "https://mostafamiandari.substack.com/p/are-we-doomed-to-rage" },
    ],
  },
  {
    date: "2026-11-13",
    title: "UTSC AI Coding Agent Workshop",
    description:
      "Adam Frost and I hosted a hands-on workshop on using coding agents in research.",
    links: [
      { label: "Workshop page", href: "/utsc-ai-coding-workshop" },
      { label: "Materials", href: "/utsc-ai-coding-workshop/part-2" },
    ],
  },
];

export const UPDATES = entries.toSorted((a, b) => b.date.localeCompare(a.date));

const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export const formatDate = (date: string) => dateFormat.format(new Date(date));

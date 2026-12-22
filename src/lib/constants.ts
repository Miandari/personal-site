import type { Project } from "@/types";

export const SITE_CONFIG = {
  name: "Mostafa Miandari Hossein",
  title: "Mostafa Miandari Hossein | PhD Candidate in Computational Social Science",
  description:
    "PhD candidate at the University of Toronto studying how people interact with each other and with systems, from social media to LLMs, and building tools for research and learning.",
  tagline: "PhD Candidate · Computational Social Science · NLP & LLMs",
  email: "mostafa.miandari@mail.utoronto.ca",
  cvPath: "/documents/Mostafa_Miandari_Hossein_CV.pdf",
  headshotPath: "/images/headshot.jpg",
  domain: "miandari.dev",
};

export const SOCIAL_LINKS = {
  github: "https://github.com/Miandari",
  linkedin: "https://www.linkedin.com/in/miandari",
  googleScholar: "https://scholar.google.ca/citations?user=e_7TwdsAAAAJ&hl=en",
  substack: "https://substack.com/@mostafamiandari",
  huggingFace: "https://huggingface.co/MostafaMiandari",
};

// The leading slash makes these work from pages other than the homepage.
export const NAV_ITEMS = [
  { label: "Updates", href: "/#updates" },
  { label: "Research", href: "/#research" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export const HERO_CONTENT = {
  paragraphs: [
    "Part researcher, part engineer. I study how people interact with each other and with systems, from social media to LLMs. The design of the medium shapes the interaction: even the same person communicates differently depending on where they post. I want to understand how, so we can design online spaces that foster healthier communication.",
    "I also build tools that make those interactions better, like an LLM interviewer that scales qualitative research, a searchable knowledge base, and a social app for accountability. In industry, I analyzed behavior across 40M users at Cafe Bazaar.",
  ],
};

export const RESEARCH: Project[] = [
  {
    title: "How LLMs Tailor Political Information",
    status: "Preprint, 2026",
    authors:
      "Mostafa Miandari Hossein*, Victória Oldemburgo de Mello*, Jay J. Van Bavel, Michael Inzlicht, Cendri A. Hutcherson (*equal contribution)",
    description:
      "Do LLMs change only their tone for people with different politics, or also the facts they give them? We asked six models ten questions on five policies, and the facts changed too. Stating a liberal or conservative view before the question moved the lean of the answers (the balance of liberal and conservative claims) by 37 percentage points, while switching to another model moved it by 13.8. When the model only had a memory of the user, written from a real partisan's survey answers with no mention of political affiliation, answers to liberals and conservatives still differed by 7.9 points.",
    tags: ["LLMs", "Political Information", "Personalization"],
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2612.29217" },
      { label: "Summary page", href: "/claim_tailoring" },
      { label: "Code", href: "https://github.com/Miandari/llm-claim-tailoring" },
      { label: "Data", href: "https://huggingface.co/datasets/MostafaMiandari/llm-claim-tailoring-data" },
    ],
  },
  {
    title: "Emotional Fingerprints of Social Media Platforms",
    status: "Preprint, 2026",
    authors:
      "Mostafa Miandari Hossein, Cendri A. Hutcherson",
    description:
      "Do people sound the same about politics on every platform? Across 241,127 posts on the same 20 political topics, anger was the most common emotion on X and Bluesky, and happiness on Instagram. To check that this wasn't just different people, we compared 602 accounts with themselves. The gap held: anger made up 46% of their emotional posts on X and 35% on Instagram. Two behaviors accounted for most of it: people posted more about their own lives on Instagram, and quoted other people's posts on X.",
    tags: ["Social Media", "Emotion", "NLP"],
    links: [
      { label: "Paper", href: "https://doi.org/10.31234/fku7m" },
      { label: "Code and classifiers", href: "https://github.com/Miandari/social-media-emotional-fingerprints" },
      { label: "Blog post", href: "https://mostafamiandari.substack.com/p/are-we-doomed-to-rage" },
    ],
  },
  {
    title: "Information Fingerprints",
    status: "In progress",
    description:
      "This project asks what information different platforms surface about the same events, not just whether it's true.",
    tags: ["Social Media", "Information"],
  },
  {
    title: "Small Open Models for Psychology",
    status: "Ongoing",
    description:
      "The goal is small, distilled models for psychology research that are cheap, reliable, and able to run privately. The first step is open: a 400M-parameter model, trained on an LLM's labels, that checks whether a text states a given claim. We used it in the paper on how LLMs tailor political information.",
    tags: ["Distillation", "Open Models", "Text Classification"],
    links: [
      { label: "Model", href: "https://huggingface.co/MostafaMiandari/claim-presence-ettin-400m" },
      { label: "Hugging Face", href: "https://huggingface.co/MostafaMiandari" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Personal Knowledge Base",
    description:
      "I love learning, but there's always too much to learn and it's too easy to forget. This is a personal wiki that grows from what I read and save, connected to an LLM through an MCP server, so I can ask things like \"what do I know about agent memory?\" The pages are plain markdown files, and it runs locally. I also use Scout, a private agent that summarizes papers, repos, and talks based on my interests and what I already know.",
    tags: ["MCP", "Hybrid Search", "Python"],
    links: [
      { label: "GitHub", href: "https://github.com/Miandari/personal-knowledge-base-mcp" },
    ],
  },
  {
    title: "Adaptive Qualitative Interviewer",
    description:
      "Traditional surveys scale but are rigid. Qualitative interviews are rich but expensive and time-consuming. The challenge is designing an interaction that balances both. This system uses LLMs to ask adaptive follow-up questions based on participant responses, while ensuring key topics are covered. You get interview depth at survey scale.",
    tags: ["LangGraph", "LLMs", "REST API", "Research Methods"],
    links: [
      { label: "GitHub", href: "https://github.com/Miandari/adaptive-qualitative-interviewer" },
    ],
  },
  {
    title: "Gritful",
    description:
      "Most habit apps are solo tools, and motivation fades when no one's watching. Gritful is a social app for any goal: track anything you want, compete with friends, and stay accountable through shared progress. Flexible scoring rewards progress over perfection, so you're competing to improve, not to be perfect.",
    tags: ["Next.js", "Supabase", "Full-Stack", "Product"],
    links: [
      { label: "Live site", href: "https://gritful.app" },
      { label: "GitHub", href: "https://github.com/Miandari/gritful" },
    ],
  },
];

export const EXPERIENCE_CONTENT = {
  summary:
    "I have over five years of industry experience spanning product analytics, people analytics, and data science. At Cafe Bazaar, I analyzed user behavior across 40 million users, designing A/B experiments and building predictive models to understand how people engage with products. I've also modeled team dynamics and performance in HR analytics, built recommendation systems, and developed NLP pipelines for market intelligence. These roles shaped how I think about interaction at scale, both human-to-system and human-to-human. Full details on LinkedIn and CV.",
};

export const EDUCATION_CONTENT = {
  summary:
    "I'm finishing my PhD in psychology at the University of Toronto's Decision Neuroscience Lab, advised by Cendri Hutcherson. My research across both MSc and PhD focuses on human behavior and interaction, using computational methods like reinforcement learning, NLP, and LLMs to understand how context shapes the way people communicate and make decisions.",
  details:
    "My coursework and teaching cover both technical and behavioral domains: machine learning, reinforcement learning, algorithms, and statistical inference on one side; cognitive science, human-computer interaction, and visual neuroscience on the other. Full details in CV.",
};

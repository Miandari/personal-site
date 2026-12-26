import type { LabelledLink, Medium, Project, ResearchTheme } from "@/types";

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
    "I study how the medium shapes interaction. People post on social media, ask LLMs questions, and work in groups with rules. Each of these settings can change what they say, what they learn, and whether they cooperate, even when the people are the same. I want to know which parts of a medium make the difference, and use that to design better ones.",
    "I’m part researcher, part engineer, so I also build the tools my research needs: small open models for psychology, a multiplayer game for studying cooperation, and a voice agent for experiments. In industry, I analyzed behavior across 40M users at Cafe Bazaar.",
  ],
};

// The three tabs at the top of the homepage.
export const SETTINGS: {
  medium: Medium;
  label: string;
  title: string;
  text: string;
  links: LabelledLink[];
}[] = [
  {
    medium: "social",
    label: "Social media",
    title: "How platforms shape what people say",
    text: "You speak in front of an audience. Replies, quotes and feeds decide who hears you, and how.",
    links: [
      { label: "Emotional Fingerprints", href: "#emotional-fingerprints" },
    ],
  },
  {
    medium: "llm",
    label: "LLMs",
    title: "How LLMs shape what people learn",
    text: "One on one with a model, the answer changes with who is asking.",
    links: [{ label: "How LLMs Tailor Political Information", href: "#llm-tailoring" }],
  },
  {
    medium: "game",
    label: "Games",
    title: "How rules shape whether groups cooperate",
    text: "With shared rules and a shared outcome, a group has to find a way to keep going.",
    links: [{ label: "The Clean-Up Game", href: "#clean-up-game" }],
  },
];

export const RESEARCH_INTRO = {
  lead: "Interaction is how we make sense of the world. When the medium changes, so does the interaction.",
  paragraphs: [
    "Every medium makes some things easy and others hard. Over time, that creates its own dynamics: what people share, how they treat each other, and what starts to feel normal. I want to understand how design, behavior, and culture work together to create those dynamics, and how we might design better ways to interact.",
    "I explore these questions in three settings.",
  ],
};

// To add a paper to a theme, add it to works and give it a figure in sections.tsx. With two or
// more, buttons appear above the panel to switch between them.
export const RESEARCH: ResearchTheme[] = [
  {
    id: "social-media",
    medium: "social",
    title: "Social media",
    text: "The same person can be remarkably different on two platforms. What is it about each platform that brings out different sides of us? I study how the design of social media shapes the emotions people express, the information that spreads, and how groups come to see one another.",
    works: [
      {
        id: "emotional-fingerprints",
        short: "Emotional fingerprints",
        title: "Same voices, different emotional fingerprints: The prominence of political anger varies with platform affordances",
        status: "Sample study · Preprint, 2026",
        authors: "Mostafa Miandari Hossein, Cendri A. Hutcherson",
        description:
          "On average, the same accounts were angrier on X and happier on Instagram. Much of the difference went with what people do on each platform: posting about their own lives on Instagram, and quoting others on X.",
        links: [
          { label: "Paper", href: "https://doi.org/10.31234/fku7m" },
          { label: "Summary page", href: "/emotional_fingerprints" },
          { label: "Code and classifiers", href: "https://github.com/Miandari/social-media-emotional-fingerprints" },
          { label: "Blog post", href: "https://mostafamiandari.substack.com/p/are-we-doomed-to-rage" },
        ],
      },
    ],
  },
  {
    id: "conversations-with-ai",
    medium: "llm",
    title: "Conversations with AI",
    text: "AI is a new medium of interaction. For most of history, we relied on each other to learn about the world and to express what we feel. Now AI is part of that exchange, and the dynamics it creates will be consequential. I study how it shapes the information we get, the way we express ourselves, and how we relate to other people.",
    works: [
      {
        id: "llm-tailoring",
        short: "Tailored information",
        title: "Large language models tailor political information to users’ stated and inferred beliefs",
        status: "Sample study · Preprint, 2026",
        authors:
          "Mostafa Miandari Hossein*, Victória Oldemburgo de Mello*, Jay J. Van Bavel, Michael Inzlicht, Cendri A. Hutcherson (*equal contribution)",
        description:
          "When a user states a political view, the facts a model gives shift toward it. A smaller shift appears even when the model only has a memory of the user that says nothing about political affiliation.",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2612.29217" },
          { label: "Summary page", href: "/claim_tailoring" },
          { label: "Code", href: "https://github.com/Miandari/llm-claim-tailoring" },
          { label: "Data", href: "https://huggingface.co/datasets/MostafaMiandari/llm-claim-tailoring-data" },
        ],
      },
    ],
  },
  {
    id: "games",
    medium: "game",
    title: "Games and cooperation",
    text: "Games let us change the rules of interaction, one at a time. I want to understand what makes cooperation sustainable, when it breaks down, and whether competition itself can help keep it going.",
    works: [
      {
        id: "clean-up-game",
        short: "The Clean-Up Game",
        title: "The Clean-Up Game",
        status: "Multiplayer experiment",
        description:
          "Players eat fruit from a field, but the fruit only grows back if someone leaves to clean the river. 159 groups played an earlier version. The new one runs in the browser, and its rules are settings, such as whether players can run out of health or punish each other.",
        note: "Based on Clean Up, a game first used to study cooperation between AI agents.",
        links: [
          { label: "Play in your browser", href: "https://cleanup.miandari.dev" },
          { label: "GitHub", href: "https://github.com/Miandari/river-commons-game" },
        ],
      },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "small-open-models",
    title: "Distilled Models for Psychology",
    description:
      "The goal is small models for psychology research that are cheap, reliable, and able to run privately. The first ones are open, and each is trained to reproduce an LLM’s labels. A 400M-parameter model checks whether a text states a given claim, and smaller classifiers label emotion, self-presentation and reactivity in posts. We used them in both preprints above.",
    tags: ["Distillation", "Text Classification", "Open Models"],
    links: [
      { label: "Claim model", href: "https://huggingface.co/MostafaMiandari/claim-presence-ettin-400m" },
      { label: "Post classifiers", href: "https://github.com/Miandari/social-media-emotional-fingerprints/tree/main/classifiers" },
      { label: "Hugging Face", href: "https://huggingface.co/MostafaMiandari" },
    ],
  },
  {
    id: "knowledge-base",
    title: "Personal Knowledge Base",
    description:
      "I love learning, but there’s always too much to learn and it’s too easy to forget. This is a personal wiki that grows from what I read and save. It connects to an LLM through an MCP server, so I can ask it questions and add to it as I talk. The pages are plain markdown files on my own computer. I also use Scout, a private agent that summarizes papers, repos, and talks based on my interests and what I already know.",
    tags: ["MCP", "Hybrid Search", "Python"],
    links: [
      { label: "GitHub", href: "https://github.com/Miandari/personal-knowledge-base-mcp" },
    ],
  },
  {
    id: "gritful",
    title: "Gritful",
    description:
      "Most habit apps are solo tools, and motivation fades when no one’s watching. Gritful is a social app for any goal: track anything you want, compete with friends, and stay accountable by sharing your progress. The scoring rewards progress, so you’re competing to improve, not to be perfect.",
    tags: ["Next.js", "Supabase", "Full-Stack", "Product"],
    links: [
      { label: "Live site", href: "https://gritful.app" },
      { label: "GitHub", href: "https://github.com/Miandari/gritful" },
    ],
  },
  {
    id: "interviewer",
    title: "Adaptive Qualitative Interviewer",
    description:
      "Surveys scale but are rigid. Interviews are rich but slow and expensive. This system sits between the two: an LLM asks follow-up questions based on what each participant says, while making sure the key topics are covered.",
    tags: ["LangGraph", "LLMs", "REST API", "Research Methods"],
    links: [
      { label: "GitHub", href: "https://github.com/Miandari/adaptive-qualitative-interviewer" },
    ],
  },
  {
    id: "voice-agent",
    title: "Voice Agent for Experiments",
    description:
      "A voice agent and the website it runs on, which I designed for a collaboration. People in the study talk with it out loud. It turns what they say into text, passes it to an LLM, and speaks the answer.",
    tags: ["Speech-to-Text", "LLMs", "Text-to-Speech"],
  },
];

export const EXPERIENCE_CONTENT = {
  subtitle: "Product analytics, people analytics, data science",
  paragraphs: [
    "I have over five years of industry experience in product analytics, people analytics, and data science. At Cafe Bazaar, a large app marketplace, I analyzed the behavior of 40 million users, designing A/B experiments and building predictive models to understand how people use products. I’ve also modeled team dynamics and performance in HR analytics, built recommendation systems, and developed NLP pipelines for market intelligence. These roles shaped how I think about interaction, both between people and between people and systems.",
  ],
};

export const EDUCATION_CONTENT = {
  subtitle: "PhD Candidate, University of Toronto",
  paragraphs: [
    "I’m finishing my PhD in psychology in the Decision Neuroscience Lab at the University of Toronto, advised by Cendri Hutcherson. In both my MSc and my PhD, I have studied human behavior and interaction with computational methods like reinforcement learning, NLP, and LLMs.",
    "My coursework and teaching cover two sides: machine learning, reinforcement learning, algorithms, and statistical inference on one, and cognitive science, human-computer interaction, and visual neuroscience on the other.",
  ],
};

export const CONTACT_CONTENT = "Want to work together, or talk about any of this? Send me an email.";

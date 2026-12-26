import type { LabelledLink, Medium, Project } from "@/types";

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
    "I’m part researcher, part engineer, so I also build things: an LLM interviewer for qualitative research, a searchable knowledge base, and a social app for accountability. In industry, I analyzed behavior across 40M users at Cafe Bazaar.",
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
    text: "On social media, people talk in front of an audience. I study how features like replies, quotes and feeds change the emotion and the information in what they post.",
    links: [
      { label: "Emotional Fingerprints", href: "#emotional-fingerprints" },
      { label: "Information Fingerprints", href: "#information-fingerprints" },
    ],
  },
  {
    medium: "llm",
    label: "LLMs",
    title: "How LLMs shape what people learn",
    text: "More and more, people get information by asking a model, one on one. I study how the answer changes with who is asking, and what that means when no one else sees it.",
    links: [{ label: "How LLMs Tailor Political Information", href: "#llm-tailoring" }],
  },
  {
    medium: "game",
    label: "Games",
    title: "How rules shape whether groups cooperate",
    text: "In a game, everyone shares the same rules and the same outcome. I want to find out which rules, like talking first or penalties for free riders, keep a group working together.",
    links: [{ label: "The Clean-Up Game", href: "#clean-up-game" }],
  },
];

export const RESEARCH: Project[] = [
  {
    id: "llm-tailoring",
    title: "Large language models tailor political information to users’ stated and inferred beliefs",
    medium: "llm",
    status: "Preprint, 2026",
    authors:
      "Mostafa Miandari Hossein*, Victória Oldemburgo de Mello*, Jay J. Van Bavel, Michael Inzlicht, Cendri A. Hutcherson (*equal contribution)",
    description:
      "Do LLMs give people with different politics different facts, or only a different tone? We asked six models ten questions on five policies. When the user first stated a liberal or conservative view, the balance of liberal and conservative claims in the answers moved by 37 percentage points. Switching to another model moved it by 13.8. It also happened when the model only had a memory of the user that did not mention political affiliation: answers to liberals and conservatives still differed by 7.9 points.",
    tags: ["LLMs", "Political Information", "Personalization"],
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2612.29217" },
      { label: "Summary page", href: "/claim_tailoring" },
      { label: "Code", href: "https://github.com/Miandari/llm-claim-tailoring" },
      { label: "Data", href: "https://huggingface.co/datasets/MostafaMiandari/llm-claim-tailoring-data" },
    ],
  },
  {
    id: "emotional-fingerprints",
    title: "Same voices, different emotional fingerprints: The prominence of political anger varies with platform affordances",
    medium: "social",
    status: "Preprint, 2026",
    authors:
      "Mostafa Miandari Hossein, Cendri A. Hutcherson",
    description:
      "Do people sound the same about politics on every platform? Across 241,127 posts on the same 20 topics, anger was the most common emotion on X and Bluesky, and happiness was on Instagram. To check that this wasn’t just different people, we compared the same 602 accounts on X and Instagram. Anger made up 46% of their emotional posts on X and 35% on Instagram. Two behaviors explained most of the gap: people posted more about their own lives on Instagram, and quoted other people more on X.",
    tags: ["Social Media", "Emotion", "NLP"],
    links: [
      { label: "Paper", href: "https://doi.org/10.31234/fku7m" },
      { label: "Summary page", href: "/emotional_fingerprints" },
      { label: "Code and classifiers", href: "https://github.com/Miandari/social-media-emotional-fingerprints" },
      { label: "Blog post", href: "https://mostafamiandari.substack.com/p/are-we-doomed-to-rage" },
    ],
  },
  {
    id: "clean-up-game",
    title: "The Clean-Up Game",
    medium: "game",
    status: "Multiplayer experiment",
    description:
      "What does it take for a group to look after something it shares? Players eat fruit from a field, but the fruit only grows back if someone leaves to clean the river. In one version, players who go 30 seconds without eating are out of the game, so helping the group comes at a real cost. After 159 groups played an earlier version, we rebuilt the game for the browser. Its rules are now settings, so we can change one, like letting players punish each other, and see whether the group holds together.",
    note: "Based on Clean Up, a game first used to study cooperation between AI agents.",
    tags: ["Cooperation", "Social Dilemmas"],
    links: [
      { label: "GitHub", href: "https://github.com/Miandari/river-commons-game" },
    ],
  },
  {
    id: "information-fingerprints",
    title: "Information Fingerprints",
    medium: "social",
    status: "In progress",
    description:
      "When something happens, what do you hear about it on each platform? This project compares the information each one surfaces, not just whether it’s true.",
    tags: ["Social Media", "Information"],
  },
  {
    id: "small-open-models",
    title: "Small Open Models for Psychology",
    medium: "llm",
    status: "Ongoing",
    description:
      "The goal is small models for psychology research that are cheap, reliable, and able to run privately. The first ones are open, and each is trained to reproduce an LLM’s labels. A 400M-parameter model checks whether a text states a given claim, and smaller classifiers label emotion, self-presentation and reactivity in posts. We used them in the two preprints above.",
    tags: ["Distillation", "Open Models", "Text Classification"],
    links: [
      { label: "Claim model", href: "https://huggingface.co/MostafaMiandari/claim-presence-ettin-400m" },
      { label: "Post classifiers", href: "https://github.com/Miandari/social-media-emotional-fingerprints/tree/main/classifiers" },
      { label: "Hugging Face", href: "https://huggingface.co/MostafaMiandari" },
    ],
  },
];

export const PROJECTS: Project[] = [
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
      "Do people talk with an AI the way they talk with each other? To study that, participants need an AI they can speak with. This one turns what they say into text, passes it to an LLM, and says the answer out loud.",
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

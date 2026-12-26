export interface LabelledLink {
  label: string;
  href: string;
}

// The setting a piece of research is about; also the tabs at the top of the homepage.
export type Medium = "social" | "llm" | "game";

// A piece of research. Its id is used for links to it on the homepage and to pick its figure.
export interface Work {
  id: string;
  // For the button that shows it, when its theme has more than one.
  short: string;
  title: string;
  status: string;
  description: string;
  authors?: string;
  // A line under the description, such as a credit.
  note?: string;
  // Each label should be different.
  links?: LabelledLink[];
}

// One of the settings I study interaction in: the goal, and sample studies.
export interface ResearchTheme {
  id: string;
  medium: Medium;
  title: string;
  text: string;
  works: Work[];
}

export interface Project {
  // Used for links to it on the homepage (/#gritful) and to pick its figure.
  id: string;
  title: string;
  description: string;
  tags: string[];
  // Each label on a card should be different.
  links?: LabelledLink[];
}

export interface Update {
  // YYYY-MM-DD
  date: string;
  title: string;
  description: string;
  links?: LabelledLink[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface LabelledLink {
  label: string;
  href: string;
}

// The setting a piece of research is about; also the tabs at the top of the homepage.
export type Medium = "social" | "llm" | "game";

export interface Project {
  // Used for links to it on the homepage (/#gritful) and to pick its figure.
  id: string;
  title: string;
  medium?: Medium;
  status?: string;
  authors?: string;
  // A line under the description, such as a credit.
  note?: string;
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

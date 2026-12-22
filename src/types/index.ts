export interface LabelledLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  status?: string;
  authors?: string;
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

export interface SocialLink {
  platform: "github" | "linkedin" | "googleScholar" | "email";
  url: string;
  label: string;
}

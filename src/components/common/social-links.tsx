import { GraduationCap, Github, Linkedin } from "lucide-react";
import { HuggingFaceIcon, SubstackIcon } from "@/components/common/brand-icons";
import { SOCIAL_LINKS } from "@/lib/constants";

const links = [
  { label: "GitHub", href: SOCIAL_LINKS.github, icon: Github },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: Linkedin },
  { label: "Google Scholar", href: SOCIAL_LINKS.googleScholar, icon: GraduationCap },
  { label: "Substack", href: SOCIAL_LINKS.substack, icon: SubstackIcon },
  { label: "Hugging Face", href: SOCIAL_LINKS.huggingFace, icon: HuggingFaceIcon },
];

export function SocialLinks() {
  return (
    <div className="flex gap-2">
      {links.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="grid size-11 place-items-center rounded-full bg-muted text-foreground hover:text-primary"
        >
          <Icon className="size-[18px]" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

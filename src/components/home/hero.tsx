import Image from "next/image";
import { SocialLinks } from "@/components/common/social-links";
import { HERO_CONTENT, SITE_CONFIG } from "@/lib/constants";
import { SettingsFigure } from "./figures/settings-figure";

// Lines may break only after a dot, never inside a phrase.
const TAGLINE = SITE_CONFIG.tagline.replaceAll(" ", "\u00a0").replaceAll("·\u00a0", "· ");

export function Hero() {
  const [first, ...rest] = SITE_CONFIG.name.split(" ");
  const [intro, more] = HERO_CONTENT.paragraphs;

  return (
    <section className="in hero">
      <div>
        <div className="id">
          <Image src={SITE_CONFIG.headshotPath} alt={SITE_CONFIG.name} width={128} height={128} priority />
          <h1>
            <span>{first}</span> <span>{rest.join(" ")}</span>
          </h1>
        </div>
        <p className="role">{TAGLINE}</p>
        <p className="p1">{intro}</p>
        <p className="p2">{more}</p>
        <div className="act">
          <a className="btn f" href="#research">
            See my work
          </a>
          <a className="btn" href={SITE_CONFIG.cvPath} target="_blank" rel="noopener noreferrer">
            Download CV
          </a>
          <div className="soc">
            <SocialLinks />
          </div>
        </div>
      </div>
      <SettingsFigure />
    </section>
  );
}

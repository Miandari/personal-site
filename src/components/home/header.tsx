"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";

// The menu, with a dot under the section in view. The corner stays empty until
// the name in the hero has scrolled away, then shows the photo and name.
export function Header() {
  const nav = useRef<HTMLElement>(null);
  const [past, setPast] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);
  const [dotX, setDotX] = useState(0);

  useEffect(() => {
    const title = document.querySelector("h1");
    const observer = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting), {
      rootMargin: "-72px 0px 0px",
    });
    if (title) observer.observe(title);

    let last: number | null = null;
    function update() {
      const links = Array.from(nav.current?.querySelectorAll("a") ?? []);
      let index: number | null = null;
      links.forEach((link, i) => {
        const section = document.querySelector(link.hash);
        if (section && section.getBoundingClientRect().top <= innerHeight * 0.35) index = i;
      });
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd && scrollY > 0) index = links.length - 1;

      if (index !== null) {
        const link = links[index];
        setDotX(link.offsetLeft + link.offsetWidth / 2 - 4);
        // On phones the menu scrolls sideways; keep the current item in view.
        if (index !== last) nav.current!.scrollLeft = link.offsetLeft - 106;
      }
      last = index;
      setCurrent(index);
    }
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      observer.disconnect();
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className={past ? "past" : undefined}>
      <div className="in">
        <a className="me" href="#top" aria-label={`${SITE_CONFIG.name}, back to top`}>
          <Image src={SITE_CONFIG.headshotPath} alt="" width={40} height={40} />
          <span>{SITE_CONFIG.name}</span>
        </a>
        <nav aria-label="Main" ref={nav}>
          {NAV_ITEMS.map(({ label, href }, i) => (
            <a key={href} href={href} aria-current={i === current ? "true" : undefined}>
              {label}
            </a>
          ))}
          <i
            className="navdot"
            style={{ opacity: current === null ? 0 : 1, transform: `translateX(${dotX}px)` }}
          />
        </nav>
        <div className="toggle">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

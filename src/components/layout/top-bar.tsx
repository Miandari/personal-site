import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { SITE_CONFIG } from "@/lib/constants";

// The bar on pages other than the homepage: who this is, a way back, and the theme.
export function TopBar() {
  return (
    <header className="mx-auto flex h-[72px] w-full max-w-[1224px] items-center justify-between px-6">
      <Link
        href="/"
        className="flex items-center gap-3 font-serif text-[19px] font-semibold tracking-tight"
      >
        <Image
          src={SITE_CONFIG.headshotPath}
          alt=""
          width={40}
          height={40}
          className="size-10 rounded-full object-cover"
        />
        {SITE_CONFIG.name}
      </Link>
      <ThemeToggle />
    </header>
  );
}

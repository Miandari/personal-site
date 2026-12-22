import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { UpdatesList } from "@/components/common/updates-list";
import { SITE_CONFIG } from "@/lib/constants";
import { UPDATES } from "@/lib/updates";

const title = `Updates | ${SITE_CONFIG.name}`;

export const metadata: Metadata = {
  title: "Updates",
  alternates: { canonical: "/updates" },
  openGraph: {
    type: "website",
    url: "/updates",
    title,
    description: SITE_CONFIG.description,
    images: "/opengraph-image",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE_CONFIG.description,
    images: "/opengraph-image",
  },
};

export default function UpdatesPage() {
  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20 md:pb-28">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          {SITE_CONFIG.name}
        </Link>
        <h1 className="mb-10 text-4xl font-bold md:text-5xl">Updates</h1>
        <UpdatesList updates={UPDATES} heading="h2" />
      </main>
      <Footer />
    </>
  );
}

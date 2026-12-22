import type { Metadata } from "next";
import { TopBar } from "@/components/layout/top-bar";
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
      <TopBar />
      <main className="mx-auto max-w-[1224px] px-6 pt-10 pb-24">
        <h1 className="mb-10 text-4xl font-semibold md:text-[3.25rem]">Updates</h1>
        <UpdatesList updates={UPDATES} heading="h2" />
      </main>
    </>
  );
}

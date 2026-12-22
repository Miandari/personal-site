import type { MetadataRoute } from "next";
import { UPDATES } from "@/lib/updates";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://miandari.dev",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: "https://miandari.dev/updates", lastModified: UPDATES[0].date },
    { url: "https://miandari.dev/claim_tailoring" },
    { url: "https://miandari.dev/emotional_fingerprints" },
    { url: "https://miandari.dev/utsc-ai-coding-workshop" },
  ];
}

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/constants";

export const alt = SITE_CONFIG.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [first, ...rest] = SITE_CONFIG.name.split(" ");
  const root = process.cwd();
  const [sans, serif, headshot] = await Promise.all([
    readFile(join(root, "src/assets/IBMPlexSans-Regular.woff")),
    readFile(join(root, "src/assets/Newsreader-SemiBold.woff")),
    readFile(join(root, "public", SITE_CONFIG.headshotPath), "base64"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 80px",
          backgroundColor: "#f6f6f7",
          color: "#1e1c1f",
          fontFamily: "IBM Plex Sans",
        }}
      >
        <img
          src={`data:image/jpeg;base64,${headshot}`}
          alt=""
          width={280}
          height={280}
          style={{ borderRadius: 140 }}
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Newsreader",
              fontSize: 84,
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
            }}
          >
            <span>{first}</span>
            <span>{rest.join(" ")}</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 25 }}>
            {SITE_CONFIG.tagline}
          </div>
          <div style={{ marginTop: 28, fontSize: 25, color: "#bc5a1c" }}>{SITE_CONFIG.domain}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "IBM Plex Sans", data: sans, weight: 400 },
        { name: "Newsreader", data: serif, weight: 600 },
      ],
    }
  );
}

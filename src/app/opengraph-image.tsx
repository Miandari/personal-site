import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/constants";

export const alt = SITE_CONFIG.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The dark theme's colors as hex, because ImageResponse can't read oklch.
const GREEN = "#00fc92";
const TEAL = "#00d4b3";

export default async function OpengraphImage() {
  const root = process.cwd();
  const [regular, bold, headshot] = await Promise.all([
    readFile(join(root, "src/assets/Inter-Regular.ttf")),
    readFile(join(root, "src/assets/Inter-Bold.ttf")),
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
          backgroundColor: "#07080a",
          backgroundImage: "linear-gradient(160deg, #0b1a13 0%, #07080a 60%)",
          fontFamily: "Inter",
        }}
      >
        <img
          src={`data:image/jpeg;base64,${headshot}`}
          alt=""
          width={280}
          height={280}
          style={{ borderRadius: 140, border: `5px solid ${GREEN}` }}
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              backgroundImage: `linear-gradient(135deg, ${GREEN}, ${TEAL})`,
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div style={{ marginTop: 28, fontSize: 24, color: "#f2f3f5" }}>
            {SITE_CONFIG.tagline}
          </div>
          <div style={{ marginTop: 28, fontSize: 24, color: "#8f949b" }}>{SITE_CONFIG.domain}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400 },
        { name: "Inter", data: bold, weight: 700 },
      ],
    }
  );
}

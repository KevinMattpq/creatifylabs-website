import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Social share preview (WhatsApp, LinkedIn, iMessage, X…), generated at build time
// in the site's style. Applies to every page unless a page adds its own.
export const alt = "Creatify Labs — Digital marketing studio. Stories that move people.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const brand = "#ca0000";
const accent = "#ffc83d";
const ink = "#000000";
const paper = "#fafafa";

export default async function Image() {
  // The image renderer has no bold fonts built in, so Inter is bundled in assets/fonts
  const [extraBold, semiBold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Inter-800.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Inter-600.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          background: paper,
          padding: "72px 80px",
          fontFamily: "Inter",
        }}
      >
        {/* Shapes, same language as the site */}
        <div
          style={{
            position: "absolute",
            right: -90,
            top: -90,
            width: 340,
            height: 340,
            borderRadius: 9999,
            background: brand,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 150,
            bottom: 70,
            width: 110,
            height: 110,
            border: `14px solid ${ink}`,
            transform: "rotate(12deg)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            border: `4px solid ${ink}`,
            borderRadius: 9999,
            padding: "10px 28px",
            fontSize: 30,
            fontWeight: 800,
            color: brand,
            background: "#ffffff",
          }}
        >
          Creatify Labs
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 800, lineHeight: 1, color: ink, letterSpacing: -3 }}>
            Stories that
          </div>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3 }}>
            <div style={{ display: "flex", position: "relative", color: brand }}>
              <div
                style={{
                  position: "absolute",
                  left: -6,
                  right: -6,
                  bottom: 10,
                  height: 32,
                  background: accent,
                  transform: "skewX(-12deg)",
                }}
              />
              <span style={{ position: "relative" }}>move</span>
            </div>
            <span style={{ color: ink, marginLeft: 28 }}>people.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 32, fontWeight: 600, color: "#444444" }}>
            Digital marketing studio · English & Spanish
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: extraBold, weight: 800, style: "normal" },
        { name: "Inter", data: semiBold, weight: 600, style: "normal" },
      ],
    }
  );
}

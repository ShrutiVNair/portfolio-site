import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

const load = (f: string) => readFile(join(process.cwd(), "src/assets", f));

/** Shared OG card: paper background, serif headline, mono footer. */
export async function renderOg({ kicker, title, accent }: { kicker: string; title: string; accent?: string }) {
  const [serif, serifItalic, mono] = await Promise.all([
    load("Newsreader-Display.ttf"),
    load("Newsreader-DisplayItalic.ttf"),
    load("GeistMono-Regular.ttf"),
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
          background: "#f1eee7",
          color: "#16140f",
          padding: "64px 72px",
          fontFamily: "Newsreader",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: "Mono", fontSize: 22, letterSpacing: 2, color: "#57534b" }}>
          <div style={{ display: "flex", width: 46, height: 46, border: "1.5px solid #16140f", alignItems: "center", justifyContent: "center", fontFamily: "Newsreader", fontSize: 24, color: "#16140f", position: "relative" }}>
            SN
            <div style={{ position: "absolute", top: 5, right: 5, width: 7, height: 7, background: "#c63f19" }} />
          </div>
          {kicker.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: 88, lineHeight: 1, letterSpacing: -3, maxWidth: 1000 }}>
          {title}
          {accent ? <span style={{ fontFamily: "NewsreaderItalic", color: "#c63f19", marginLeft: 22 }}>{accent}</span> : null}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1.5px solid #16140f", paddingTop: 22, fontFamily: "Mono", fontSize: 22, color: "#57534b", letterSpacing: 1 }}>
          <span>SHRUTI VINOD NAIR</span>
          <span>AI TRAINING DATA · EVALUATION · DELIVERY</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Newsreader", data: serif, style: "normal", weight: 400 },
        { name: "NewsreaderItalic", data: serifItalic, style: "normal", weight: 400 },
        { name: "Mono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}

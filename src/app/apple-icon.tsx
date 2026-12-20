import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function Icon() {
  const serif = await readFile(join(process.cwd(), "src/assets/Newsreader-Display.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#16140f", color: "#f1eee7", fontSize: 92, fontFamily: "Newsreader", letterSpacing: -4, position: "relative" }}>
        SN
        <div style={{ position: "absolute", top: 26, right: 26, width: 22, height: 22, background: "#c63f19" }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Newsreader", data: serif, style: "normal", weight: 400 }] },
  );
}

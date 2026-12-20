import { ogSize, renderOg } from "@/lib/og";

export const alt = "Shruti Vinod Nair: I build the tests AI agents have to pass.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ kicker: "Portfolio", title: "I build the tests AI agents have to", accent: "pass." });
}

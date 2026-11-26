import { ImageResponse } from "next/og";

export const alt = "Swastik Jha, Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f7f6f2",
          color: "#171717",
          padding: 72,
          borderTop: "10px solid #315ceb",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, fontWeight: 700 }}>SWASTIK JHA</div>
        <div style={{ fontSize: 84, lineHeight: 1.02, fontWeight: 800, letterSpacing: -3, maxWidth: 980 }}>
          I build systems that turn ambitious ideas into reality.
        </div>
        <div style={{ fontSize: 30, color: "#6f6f6f" }}>
          Full Stack Developer · Cloud · AI · Web3
        </div>
      </div>
    ),
    size,
  );
}

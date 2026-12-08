import { ImageResponse } from "next/og";

// Original, unpersonalized keepsake. No cookies, tracking, uploads or user data.
// The exact approved 40-word pledge is intentionally repeated here.
export const runtime = "nodejs";
export const dynamic = "force-static";

const pledge = [
  "I pledge to cheer for the teams I love and welcome every fan.",
  "In victory or defeat, I will treat opponents and officials with kindness and respect.",
  "I will honor what makes each team special.",
  "I will celebrate the game.",
] as const;

export async function GET() {
  const image = new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: "#f4f0e6",
        color: "#234448",
        padding: 32,
        fontFamily: "Georgia, serif",
      }}
    >
      <div
        style={{
          border: "4px solid #b78a42",
          width: "100%",
          height: "100%",
          padding: "30px 55px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", fontFamily: "Arial, sans-serif", fontSize: 17, letterSpacing: 3, fontWeight: 700, marginBottom: 16 }}>
          CELEBRATE THE GAME
        </div>
        <div style={{ width: 62, height: 3, backgroundColor: "#b78a42", marginBottom: 18, display: "flex" }} />
        <div style={{ display: "flex", fontSize: 42, fontWeight: 700, marginBottom: 20 }}>
          The Respectful Fan Pledge
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, width: "100%" }}>
          {pledge.map((line, i) => (
            <div
              key={line}
              style={{
                display: "flex",
                fontSize: i === 1 ? 22 : 24,
                lineHeight: 1.3,
                fontWeight: i === pledge.length - 1 ? 700 : 400,
                maxWidth: 980,
              }}
            >
              {line}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontFamily: "Arial, sans-serif", fontSize: 14, marginTop: 22, letterSpacing: 0.3 }}>
          Cheer for your team. Respect your opponent. Celebrate the game.
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );

  image.headers.set("Content-Disposition", 'attachment; filename="celebrate-the-game-pledge.png"');
  image.headers.set("Cache-Control", "public, max-age=3600");
  return image;
}

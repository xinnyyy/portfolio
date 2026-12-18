import { ImageResponse } from "next/og";
import { baseURL, person } from "@/resources";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const section = url.searchParams.get("title") || "Data · Product · AI";
  const avatarResponse = await fetch(new URL(person.avatar, baseURL));

  if (!avatarResponse.ok) {
    throw new Error(`Unable to load portfolio avatar (${avatarResponse.status})`);
  }

  const avatar = `data:image/png;base64,${Buffer.from(await avatarResponse.arrayBuffer()).toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        padding: 30,
        background: "linear-gradient(135deg, #f7f4ff 0%, #fff7fa 54%, #eef6ff 100%)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 28,
          padding: "34px 38px 34px 54px",
          overflow: "hidden",
          border: "1px solid #e8e9f0",
          borderRadius: 30,
          background: "#ffffff",
          boxShadow: "0 24px 70px rgba(48, 57, 91, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            minWidth: 0,
            paddingRight: 8,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 17px",
              border: "1px solid #e4defb",
              borderRadius: 999,
              background: "#f5f1ff",
              color: "#5947a5",
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 1.2,
              textTransform: "uppercase",
            }}
          >
            {section}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              color: "#151a2d",
              fontSize: 68,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.05,
            }}
          >
            {person.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 12,
              color: "#5f6d8a",
              fontSize: 30,
              fontWeight: 600,
            }}
          >
            Data · Product · AI
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 590,
              marginTop: 22,
              color: "#566176",
              fontSize: 22,
              lineHeight: 1.45,
            }}
          >
            Turning complex data and user needs into thoughtful solutions and better decisions.
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 30 }}>
            {["Analytics", "Product thinking", "Applied AI"].map((skill) => (
              <div
                key={skill}
                style={{
                  display: "flex",
                  padding: "9px 14px",
                  border: "1px solid #e8eaf1",
                  borderRadius: 999,
                  background: "#fbfcff",
                  color: "#45516a",
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                {skill}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 34,
              color: "#8791a4",
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: 0.5,
            }}
          >
            PORTFOLIO · SINGAPORE
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 390,
            height: 500,
            flexShrink: 0,
            overflow: "hidden",
            border: "8px solid #f1edff",
            borderRadius: 26,
            background: "#eef1f7",
          }}
        >
          <img
            src={avatar}
            alt={person.name}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
          />
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  );
}

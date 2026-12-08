import { profile } from "@/data/profile";

export function OgTemplate({ compact = false }: { compact?: boolean }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: compact ? "center" : "flex-end",
        background: "#0B0D10",
        color: "#F5F7FA",
        padding: compact ? 4 : 72,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: compact ? 8 : 22,
          letterSpacing: compact ? 1 : 4,
          color: "#C5D0FF",
          textTransform: "uppercase",
        }}
      >
        {profile.role}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: compact ? 4 : 18,
          fontSize: compact ? 12 : 72,
          lineHeight: 1,
          letterSpacing: -1,
        }}
      >
        {compact ? profile.initials : profile.name}
      </div>
      {compact ? null : (
        <div style={{ display: "flex", marginTop: 18, fontSize: 28, color: "#A0A8B5" }}>
          {profile.location.label}
        </div>
      )}
    </div>
  );
}

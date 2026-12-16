export default function SectionHeading({ label, title, color }) {
  const accent = color || "var(--accent)";

  return (
    <div style={{ marginBottom: "3rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.75rem" }}>
        <span aria-hidden="true" style={{ width: "24px", height: "1px", background: accent }} />
        <p
          style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: "0.72rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: accent,
            margin: 0,
          }}
        >
          {label}
        </p>
      </div>
      <h2
        style={{
          fontSize: "clamp(1.85rem, 4.2vw, 2.7rem)",
          fontWeight: 600,
          color: "var(--text-primary)",
          letterSpacing: "-0.035em",
          lineHeight: 1.1,
          margin: 0,
        }}
      >
        {title}
      </h2>
    </div>
  );
}

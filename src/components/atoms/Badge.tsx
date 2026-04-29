const LEVELS = new Set(["low", "medium", "high"]);

function normalizeLevel(value: unknown): "low" | "medium" | "high" | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toLowerCase();
  return LEVELS.has(normalized) ? (normalized as "low" | "medium" | "high") : null;
}

type BadgeProps = {
  label?: string;
  value?: string | number | null;
};

export default function Badge({ label, value }: BadgeProps) {
  const level = normalizeLevel(value);
  const cls = level ? `badge badge--${level}` : "badge badge--neutral";
  const text = level ?? (value != null ? String(value) : "-");

  return (
    <span className={cls} title={label}>
      {label ? <span className="badge__label">{label}</span> : null}
      <span className="badge__value">{text}</span>
    </span>
  );
}

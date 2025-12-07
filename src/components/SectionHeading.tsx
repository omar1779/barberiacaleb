type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  variant?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  variant = "light",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center" : "text-left";
  const isDark = variant === "dark";

  return (
    <header className={`space-y-3 ${alignment}`}>
      {eyebrow ? (
        <p
          className={`text-sm font-semibold uppercase tracking-[0.2em] ${
            isDark ? "text-amber-300" : "text-amber-600"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`text-3xl font-semibold ${isDark ? "text-white" : "text-zinc-900"}`}>{title}</h2>
      {subtitle ? (
        <p className={`text-base ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>{subtitle}</p>
      ) : null}
    </header>
  );
}

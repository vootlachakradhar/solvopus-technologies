export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow && (
        <span className={`eyebrow ${dark ? "!text-accent-300" : ""}`}>{eyebrow}</span>
      )}
      <h2
        className={`mt-3 text-display-md ${dark ? "text-white" : "text-ink-900"} text-balance`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg leading-relaxed ${dark ? "text-ink-200" : "text-ink-600"} text-pretty`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

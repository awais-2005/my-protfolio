export default function SectionHeading({
  eyebrow,
  title,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl text-paper sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

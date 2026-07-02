import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";

const COURSEWORK: string[] = [];

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-10">
        <SectionHeading eyebrow="Grounding" title="Education" />

        <div className="mt-12 flex flex-col gap-6 border border-ink-line bg-ink-soft p-8 sm:flex-row sm:items-start sm:gap-8">
          <GraduationCap size={28} className="shrink-0 text-brass" strokeWidth={1.5} />
          <div>
            <h3 className="font-display text-xl text-paper">
              BS Computer Science
            </h3>
            <p className="mt-1 text-sm text-paper-dim">
              National University of Modern Languages (NUML), Islamabad ·
              Spring 2025 – 2029
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {COURSEWORK.length > 0 && COURSEWORK.map((course) => (
                <li
                  key={course}
                  className="rounded-full border border-ink-line px-3 py-1 font-mono text-[11px] text-paper-dim"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

import SectionHeading from "./SectionHeading";

const FACTS = [
  { label: "Based in", value: "Islamabad, Pakistan" },
  { label: "Studying", value: "BS Computer Science, NUML" },
  { label: "Focus", value: "Full-stack apps · LLM integration · RAG" },
  { label: "Currently exploring", value: "Agentic AI, edge-native backends" },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-10">
        <SectionHeading eyebrow="The short version" title="About" />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-paper-dim">
              I&apos;m a full-stack developer and Computer Science student who
              likes finishing what I start. Most of my work sits at the
              intersection of solid product engineering and applied
              AI — building the interface, the API, and the database, then
              layering in an LLM where it actually earns its place.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-paper-dim">
              I&apos;m self-taught across React, Next.js, and React Native on
              the frontend, and Express.js and FastAPI on the backend, with
              hands-on experience shipping Retrieval-Augmented Generation and
              agentic systems using the Gemini and Claude APIs. I care about
              projects that are actually deployed, not just demoed.
            </p>
          </div>

          <div className="lg:col-span-5">
            <dl className="divide-y divide-ink-line border-y border-ink-line">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="font-mono text-xs uppercase tracking-widest text-paper-dim">
                    {fact.label}
                  </dt>
                  <dd className="text-right font-body text-sm text-paper sm:text-left">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

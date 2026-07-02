import {
  Braces,
  LayoutTemplate,
  Server,
  Database,
  BrainCircuit,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const CATEGORIES = [
  {
    icon: Braces,
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C", "C++", "SQL"],
  },
  {
    icon: LayoutTemplate,
    label: "Frontend",
    items: ["React.js", "Next.js 14", "React Native", "Tailwind CSS", "HTML5 / CSS3"],
  },
  {
    icon: Server,
    label: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "Hono"],
  },
  {
    icon: Database,
    label: "Databases & Storage",
    items: ["MongoDB", "MySQL", "Cloudflare D1", "Cloudflare R2"],
  },
  {
    icon: BrainCircuit,
    label: "AI & ML",
    items: ["Google Gemini API", "Anthropic Claude", "OpenAI GPT", "Hugging Face Transformers", "RAG", "LangChain"],
  },
  {
    icon: ShieldCheck,
    label: "Auth & Security",
    items: ["JWT", "Passport.js", "Google OAuth 2.0", "Session Management"],
  },
  {
    icon: Wrench,
    label: "Tools & Platforms",
    items: ["Git / GitHub", "Cloudflare Workers", "Netlify", "REST APIs"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-10">
        <SectionHeading eyebrow="Toolkit" title="What I build with" />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map(({ icon: Icon, label, items }) => (
            <div
              key={label}
              className="group border border-ink-line bg-ink-soft p-6 transition-colors hover:border-brass-dim"
            >
              <Icon size={20} className="text-brass" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-lg text-paper">{label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-ink-line px-3 py-1 font-mono text-[11px] text-paper-dim"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "./SectionHeading";

const PROJECTS = [
  {
    name: "Resumlyze",
    tagline: "AI-powered resume analyzer",
    description:
      "A full-stack resume analyzer that scores resumes with structured JSON output and section-by-section feedback, powered by the Gemini API. Includes a resume polisher where users approve or discard AI rewrites per section, six PDF templates generated with Handlebars, and full auth with Passport.js, JWT, and Google OAuth 2.0.",
    stack: [
      "Next.js",
      "Express.js",
      "TypeScript",
      "MongoDB",
      "Gemini API",
      "Cloudflare R2",
    ],
    live: "https://resumlyze.netlify.app",
    repo: "https://github.com/awais-2005/resume-analyzer-frontend",
  },
  {
    name: "Tic Tac Toe",
    tagline: "Real-time online multiplayer game",
    description:
      "A browser-based Tic Tac Toe game where two players compete live. The FastAPI backend handles room creation, turn validation, and win/draw detection, while the frontend runs on plain HTML, CSS, and JavaScript with no framework overhead.",
    stack: ["FastAPI", "WebSockets", "JavaScript"],
    repo: "https://github.com/awais-2005/Tic-Tac-Toe",
  },
  {
    name: "My Wallet",
    tagline: "Cross-platform expense tracker",
    description:
      "A React Native expense tracker with full CRUD, category-based tracking, and reporting. The API runs on Hono over Cloudflare Workers, backed by Cloudflare D1 for low-latency edge data access, with a Lottie splash screen for a polished first launch.",
    stack: ["React Native", "Hono", "Cloudflare Workers", "Cloudflare D1"],
    repo: "https://github.com/awais-2005/My-Wallet",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-10">
        <SectionHeading eyebrow="Selected work" title="Three things I shipped" />

        <div className="mt-12 flex flex-col divide-y divide-ink-line border-y border-ink-line">
          {PROJECTS.map((project, i) => (
            <article
              key={project.name}
              className="grid gap-6 py-10 sm:grid-cols-12 sm:gap-8"
            >
              <div className="sm:col-span-1">
                <span className="font-mono text-xs text-paper-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="sm:col-span-7">
                <h3 className="font-display text-2xl text-paper">
                  {project.name}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-brass">
                  {project.tagline}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper-dim">
                  {project.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-ink-line px-3 py-1 font-mono text-[11px] text-paper-dim"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-4 sm:col-span-4 sm:justify-end">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="focus-ring inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:text-brass"
                  >
                    Live
                    <ArrowUpRight size={14} />
                  </a>
                )}
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="focus-ring inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:text-brass"
                >
                  <Github size={14} />
                  Code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowRight, Github, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-32 sm:pt-36"
    >
      {/* ambient glow behind the portrait */}
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[28rem] w-[28rem] rounded-full bg-brass/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-content items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-8">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
            Full-Stack &amp; AI Developer — Islamabad, PK
          </p>

          <h1 className="mt-6 font-display text-5xl leading-[1.05] text-paper sm:text-6xl lg:text-7xl">
            Rana Awais
          </h1>

          <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-paper-dim sm:text-xl">
            I build production-grade web and mobile apps, then wire them into
            AI — resume analyzers, RAG pipelines, real-time backends, and
            serverless APIs that run at the edge.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="focus-ring group inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:bg-brass-bright"
            >
              See the work
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              className="focus-ring rounded-full border border-ink-line px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-brass hover:text-brass"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-12 flex items-center gap-5 text-paper-dim">
            <a
              href="https://github.com/awais-2005"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="focus-ring transition-colors hover:text-brass"
            >
              <Github size={20} />
            </a>
            <a
              href="mailto:rmawais852689@gmail.com"
              aria-label="Email"
              className="focus-ring transition-colors hover:text-brass"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute -inset-3 border border-ink-line" aria-hidden="true" />
            <div className="relative h-full w-full overflow-hidden border border-ink-line bg-ink-soft">
              <Image
                src="/awais.jpg"
                alt="Portrait of Rana Awais"
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 80vw"
                className="object-cover grayscale contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
            </div>
            <span className="absolute -bottom-3 left-4 border border-ink-line bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-brass">
              Islamabad, PK
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

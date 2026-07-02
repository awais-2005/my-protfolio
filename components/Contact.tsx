import { Mail, Phone, Github, ArrowUpRight } from "lucide-react";

const CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: "rmawais852689@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=rmawais852689@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+92 316 385 3822",
    href: "https://wa.me/923163853822",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/awais-2005",
    href: "https://github.com/awais-2005",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-10">
        <div className="border border-ink-line bg-ink-soft p-8 sm:p-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
            Let&apos;s talk
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl text-paper sm:text-4xl">
            Have something worth building?
          </h2>
          <p className="mt-4 max-w-lg text-paper-dim">
            I&apos;m open to internships, freelance work, and full-stack or
            AI-integration roles. The fastest way to reach me is email.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {CHANNELS.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                className="focus-ring group flex items-center justify-between gap-3 border border-ink-line px-5 py-4 transition-colors hover:border-brass-dim"
              >
                <span className="flex items-center gap-3">
                  <Icon size={18} className="text-brass" strokeWidth={1.5} />
                  <span className="flex flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-paper-dim">
                      {label}
                    </span>
                    <span className="text-sm text-paper">{value}</span>
                  </span>
                </span>
                <ArrowUpRight
                  size={14}
                  className="shrink-0 text-paper-dim transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brass"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

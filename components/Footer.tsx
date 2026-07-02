export default function Footer() {
  return (
    <footer className="py-10">
      <div className="mx-auto flex max-w-content flex-col items-center gap-4 px-6 text-center sm:flex-row sm:justify-between sm:px-10 sm:text-left">
        <p className="font-mono text-xs text-paper-dim">
          © {new Date().getFullYear()} Rana Awais
        </p>
        <a
          href="#top"
          className="focus-ring font-mono text-xs uppercase tracking-widest text-paper-dim transition-colors hover:text-brass"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}

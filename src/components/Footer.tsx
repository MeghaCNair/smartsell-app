export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[var(--color-sage)] bg-[var(--color-bg)] py-10 text-center"
    >
      <div className="max-w-4xl mx-auto px-6">
        <p className="text-[var(--color-text)] font-semibold mb-2">SmartSell</p>
        <nav className="mb-2">
          <a href="#" className="text-[var(--color-primary)] hover:underline mx-2">About</a>
          <span className="text-[var(--color-text)]">·</span>
          <a href="#" className="text-[var(--color-primary)] hover:underline mx-2">Privacy</a>
          <span className="text-[var(--color-text)]">·</span>
          <a href="#" className="text-[var(--color-primary)] hover:underline mx-2">Terms</a>
        </nav>
        <p className="text-xs text-[var(--color-text)] opacity-60">
          Concept prototype — not a licensed financial advisor.
        </p>
      </div>
    </footer>
  );
}

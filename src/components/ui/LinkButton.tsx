const BUTTON =
  "inline-flex h-8 items-center gap-1.5 rounded-[9px] border border-line bg-chip px-3 font-mono text-xs text-muted no-underline transition-colors duration-150 hover:bg-hover hover:text-fg";

export function LinkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={BUTTON}>
      {children}
    </a>
  );
}

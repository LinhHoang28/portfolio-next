export function CornerCrosshairs() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -left-1.5 select-none font-mono text-[11px] leading-none text-foreground/20 print:hidden"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-1.5 select-none font-mono text-[11px] leading-none text-foreground/20 print:hidden"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -left-1.5 select-none font-mono text-[11px] leading-none text-foreground/20 print:hidden"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1.5 -bottom-2 select-none font-mono text-[11px] leading-none text-foreground/20 print:hidden"
      >
        +
      </span>
    </>
  );
}

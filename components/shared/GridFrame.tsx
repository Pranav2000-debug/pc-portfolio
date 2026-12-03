const columns = Array.from({ length: 12 }, (_, i) => i);

/** Fixed hairline column guides inside the page gutter: 12 columns, 4 on mobile. */
export default function GridFrame() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-y-0 inset-x-(--gutter) z-0 grid grid-cols-4 border-r border-foreground/4 md:grid-cols-12"
    >
      {columns.map((i) => (
        <span key={i} className="border-l border-foreground/4 max-md:nth-[n+5]:hidden" />
      ))}
    </div>
  );
}

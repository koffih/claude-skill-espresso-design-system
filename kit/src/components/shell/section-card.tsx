import Link from "next/link";

// A bordered card with a title row (and an optional "see all" link), for lists and feeds.
// Rows inside: <ul className="divide-y"> with px-4 py-3 rows and hover:bg-surface-gray-1.
export function SectionCard({ title, more, children }: {
  title: string;
  more?: { label: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-xl border bg-card">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h2 className="text-sm font-semibold">{title}</h2>
        {more && <Link href={more.href} className="text-xs font-medium text-muted-foreground hover:text-foreground">{more.label}</Link>}
      </div>
      {children}
    </section>
  );
}

// Empty state inside a card: one sentence that says what to do next.
export function EmptyRow({ children }: { children: React.ReactNode }) {
  return <p className="px-4 py-8 text-center text-sm text-muted-foreground">{children}</p>;
}

import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

// Page title band: breadcrumb, title, one line of description, actions on the right.
export function PageHeader({ title, description, breadcrumb, actions }: {
  title: string;
  description?: React.ReactNode;
  breadcrumb?: { title: string; href: string }[];
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 border-b px-5 pt-4 pb-4 lg:px-6">
      <div className="min-w-0">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
            {breadcrumb.map((b) => (
              <span key={b.href} className="flex items-center gap-1">
                <Link href={b.href} className="rounded hover:text-foreground">{b.title}</Link>
                <ChevronRightIcon className="size-3" />
              </span>
            ))}
          </nav>
        )}
        <h1 className="truncate text-xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}

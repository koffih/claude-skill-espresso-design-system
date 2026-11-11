import { AppShell } from "@/components/shell/app-shell";
import { AppSidebar } from "@/components/shell/app-sidebar";
import { CommandSearch } from "@/components/shell/command-search";
import { LinkButton } from "@/components/ui/link-button";

// Example admin frame. Replace the brand, the email and the search items with real data.
// To keep the sidebar collapsed across reloads, read the "sidebar_state" cookie here and pass
// defaultOpen (see references/integration.md: it makes the layout dynamic).
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      sidebar={<AppSidebar brand={{ name: "Acme Admin", initials: "AA" }} email="admin@example.com" counters={{ "/": 3 }} />}
      search={<CommandSearch items={[{ id: "R-0001", title: "First record", detail: "R-0001", href: "/" }]} />}
      actions={<LinkButton size="sm" href="/style-guide">Style guide</LinkButton>}
    >
      {children}
    </AppShell>
  );
}

import { AppShell } from "@/components/shell/app-shell";
import { AppSidebar } from "@/components/shell/app-sidebar";
import { CommandSearch } from "@/components/shell/command-search";
import { SCREEN_SEARCH } from "@/components/shell/navigation";

// Every screen of the gallery sits in the Espresso frame.
// A page sets data-content-padding="false" to run edge to edge (POS, logistics, invoice...).
export default function GalleryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <AppShell
      sidebar={<AppSidebar brand={{ name: "Acme Admin", initials: "AA" }} email="admin@example.com" />}
      search={<CommandSearch items={SCREEN_SEARCH} />}
    >
      <div className="min-h-0 min-w-0 overflow-x-clip p-4 [--dashboard-header-height:--spacing(12)] has-data-[content-padding=false]:p-0 md:p-6 md:has-data-[content-padding=false]:p-0">
        {children}
      </div>
    </AppShell>
  );
}

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

// The admin frame: sidebar on the left, a 48 px sticky top bar, the page below.
// Read the "sidebar_state" cookie in the server layout and pass it as defaultOpen,
// so the sidebar keeps its state across reloads without a flash.
export function AppShell({ sidebar, search, actions, defaultOpen = true, children }: {
  sidebar: React.ReactNode;
  search?: React.ReactNode;
  actions?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      {sidebar}
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-2 border-b bg-background/95 px-3 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <SidebarTrigger aria-label="Show or hide the menu" />
          <Separator orientation="vertical" className="mx-1 h-5" />
          <div className="min-w-0 flex-1">{search}</div>
          {actions && <div className="ml-auto flex shrink-0 items-center gap-1.5">{actions}</div>}
        </header>
        <div className="flex-1">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}

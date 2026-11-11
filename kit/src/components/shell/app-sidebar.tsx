"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader,
  SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarRail,
} from "@/components/ui/sidebar";
import { Brand } from "./brand";
import { AccountMenu } from "./account-menu";
import { NAV, isActive } from "./navigation";

// Collapsible sidebar: brand on top, grouped links from NAV, account menu at the bottom.
// onSignOut can be a server action passed from the layout.
export function AppSidebar({ brand, email, onSignOut, counters = {} }: {
  brand: { name: string; initials: string };
  email: string;
  onSignOut?: () => void | Promise<void>;
  /** Number shown on the right of a link, keyed by href (open tasks, unread...). */
  counters?: Record<string, number>;
}) {
  const path = usePathname();
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-12 justify-center px-3">
        <Link href="/" aria-label={brand.name} className="rounded-md outline-none">
          <Brand name={brand.name} initials={brand.initials} />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {NAV.map(({ group, links }) => (
          <SidebarGroup key={group}>
            <SidebarGroupLabel>{group}</SidebarGroupLabel>
            <SidebarMenu>
              {links.map(({ title, href, icon: Icon, soon }) => (
                <SidebarMenuItem key={href}>
                  {soon ? (
                    <SidebarMenuButton disabled aria-disabled tooltip={`${title} (coming soon)`} className="text-ink-gray-5">
                      <Icon />
                      <span>{title}</span>
                    </SidebarMenuButton>
                  ) : (
                    <SidebarMenuButton isActive={isActive(href, path)} tooltip={title}
                      render={<Link href={href} aria-current={isActive(href, path) ? "page" : undefined} />}>
                      <Icon />
                      <span>{title}</span>
                    </SidebarMenuButton>
                  )}
                  {soon && <SidebarMenuBadge className="text-[11px] text-ink-gray-5">soon</SidebarMenuBadge>}
                  {!soon && (counters[href] ?? 0) > 0 && <SidebarMenuBadge className="tabular">{counters[href]}</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <AccountMenu email={email} onSignOut={onSignOut} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

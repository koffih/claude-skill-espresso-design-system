"use client";

import { LogOutIcon, MonitorIcon, MoonIcon, SunIcon, ChevronsUpDownIcon } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

// Account menu in the sidebar footer: who is signed in, light / dark / system, sign out.
export function AccountMenu({ email, onSignOut }: { email: string; onSignOut?: () => void | Promise<void> }) {
  const { theme, setTheme } = useTheme();
  const initials = email.slice(0, 2).toUpperCase();
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" aria-label="Account menu" />}>
            <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-gray-3 text-[11px] font-semibold">
              {initials}
            </span>
            <span className="min-w-0 flex-1 truncate text-left text-sm">{email}</span>
            <ChevronsUpDownIcon className="ml-auto text-ink-gray-5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-60">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="truncate">{email}</DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Appearance</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={theme ?? "system"} onValueChange={(v) => setTheme(String(v))}>
                <DropdownMenuRadioItem value="light"><SunIcon />Light</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="dark"><MoonIcon />Dark</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="system"><MonitorIcon />System</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
            {onSignOut && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onSignOut()}>
                  <LogOutIcon />Sign out
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

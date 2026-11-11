import { LayoutDashboardIcon, PaletteIcon, SettingsIcon, UsersIcon, type LucideIcon } from "lucide-react";

export interface NavLink {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Shown greyed out with a "soon" badge, not clickable. */
  soon?: boolean;
}

export interface NavGroup {
  group: string;
  links: NavLink[];
}

// The app menu. Edit this list for your project: the sidebar and the search palette both read it.
// It lives here, not in a server layout, because icons are functions and cannot cross to a client component.
export const NAV: NavGroup[] = [
  { group: "Overview", links: [{ title: "Dashboard", href: "/", icon: LayoutDashboardIcon }] },
  { group: "Records", links: [{ title: "People", href: "/people", icon: UsersIcon, soon: true }] },
  {
    group: "System",
    links: [
      { title: "Settings", href: "/settings", icon: SettingsIcon, soon: true },
      { title: "Style guide", href: "/style-guide", icon: PaletteIcon },
    ],
  },
];

export const isActive = (href: string, path: string) => (href === "/" ? path === "/" : path.startsWith(href));

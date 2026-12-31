import {
  ActivityIcon, BanknoteIcon, BitcoinIcon, CalendarIcon, ChartBarIcon, ChartColumnIcon, ChartLineIcon, ChartNoAxesColumnIcon, CircleHelpIcon, ContactRoundIcon, FingerprintIcon, FolderOpenIcon, ForkliftIcon, GaugeIcon, GraduationCapIcon, HeartPulseIcon, HourglassIcon, InboxIcon, KanbanIcon, LayoutDashboardIcon, LayoutGridIcon, ListTodoIcon, LockIcon, LogInIcon, MailIcon, MessageSquareIcon, MessagesSquareIcon, PackageIcon, PaletteIcon, ReceiptTextIcon, ScanBarcodeIcon, ServerIcon, ShieldAlertIcon, ShoppingBagIcon, SquareCheckIcon, UserPlusIcon, UserRoundIcon, UserRoundPlusIcon, UsersIcon, WalletIcon,
  type LucideIcon,
} from "lucide-react";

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

// The gallery menu: one link per screen. Cut it down to the screens you keep.
export const NAV: NavGroup[] = [
  {
    group: "Overview",
    links: [
      { title: "Start", href: "/", icon: LayoutDashboardIcon },
    ],
  },
  {
    group: "Dashboards",
    links: [
      { title: "Default", href: "/dashboard/default", icon: ChartColumnIcon },
      { title: "CRM", href: "/dashboard/crm", icon: ChartBarIcon },
      { title: "Finance", href: "/dashboard/finance", icon: BanknoteIcon },
      { title: "Analytics", href: "/dashboard/analytics", icon: GaugeIcon },
      { title: "Productivity", href: "/dashboard/productivity", icon: ListTodoIcon },
      { title: "E-commerce", href: "/dashboard/ecommerce", icon: ShoppingBagIcon },
      { title: "Academy", href: "/dashboard/academy", icon: GraduationCapIcon },
      { title: "Logistics", href: "/dashboard/logistics", icon: ForkliftIcon },
      { title: "Infrastructure", href: "/dashboard/infrastructure", icon: ServerIcon },
      { title: "Crypto", href: "/dashboard/crypto", icon: BitcoinIcon },
      { title: "HR", href: "/dashboard/hr", icon: ContactRoundIcon },
      { title: "Health and fitness", href: "/dashboard/health-fitness", icon: HeartPulseIcon },
      { title: "Patient monitoring", href: "/dashboard/patient-monitoring", icon: ActivityIcon },
    ],
  },
  {
    group: "Apps",
    links: [
      { title: "Mail", href: "/mail", icon: MailIcon },
      { title: "Mail (framed)", href: "/dashboard/mail", icon: InboxIcon },
      { title: "Chat", href: "/chat", icon: MessageSquareIcon },
      { title: "Chat (framed)", href: "/dashboard/chat", icon: MessagesSquareIcon },
      { title: "Calendar", href: "/dashboard/calendar", icon: CalendarIcon },
      { title: "Kanban", href: "/dashboard/kanban", icon: KanbanIcon },
      { title: "Tasks", href: "/dashboard/tasks", icon: SquareCheckIcon },
      { title: "Files", href: "/dashboard/file-manager", icon: FolderOpenIcon },
      { title: "Invoice", href: "/dashboard/invoice", icon: ReceiptTextIcon },
      { title: "Point of sale", href: "/dashboard/pos", icon: ScanBarcodeIcon },
    ],
  },
  {
    group: "Records",
    links: [
      { title: "Users", href: "/dashboard/users", icon: UsersIcon },
      { title: "Roles", href: "/dashboard/roles", icon: LockIcon },
      { title: "Products", href: "/dashboard/products", icon: PackageIcon },
      { title: "Profile", href: "/dashboard/profile", icon: UserRoundIcon },
    ],
  },
  {
    group: "Sign in",
    links: [
      { title: "Login v1", href: "/auth/v1/login", icon: FingerprintIcon },
      { title: "Register v1", href: "/auth/v1/register", icon: UserPlusIcon },
      { title: "Login v2", href: "/auth/v2/login", icon: LogInIcon },
      { title: "Register v2", href: "/auth/v2/register", icon: UserRoundPlusIcon },
    ],
  },
  {
    group: "Earlier versions",
    links: [
      { title: "Default v1", href: "/dashboard/default-v1", icon: LayoutGridIcon },
      { title: "CRM v1", href: "/dashboard/crm-v1", icon: ChartNoAxesColumnIcon },
      { title: "Finance v1", href: "/dashboard/finance-v1", icon: WalletIcon },
      { title: "Analytics v1", href: "/dashboard/analytics-v1", icon: ChartLineIcon },
    ],
  },
  {
    group: "System",
    links: [
      { title: "Coming soon", href: "/dashboard/coming-soon", icon: HourglassIcon },
      { title: "Unauthorized", href: "/unauthorized", icon: ShieldAlertIcon },
      { title: "Not found", href: "/dashboard/anything", icon: CircleHelpIcon },
      { title: "Style guide", href: "/style-guide", icon: PaletteIcon },
    ],
  },
];

// Sample records for the search palette.
export const SCREEN_SEARCH = [
  { id: "INV-0042", title: "Invoice INV-0042", detail: "Draft", href: "/dashboard/invoice" },
  { id: "USR-0007", title: "User directory", detail: "Users", href: "/dashboard/users" },
];

// "/dashboard/crm" must not light up on "/dashboard/crm-v1": match whole path segments.
export const isActive = (href: string, path: string) => path === href || (href !== "/" && path.startsWith(`${href}/`));

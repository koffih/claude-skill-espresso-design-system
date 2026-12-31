import type { ColumnDef } from "@tanstack/react-table";
import { cn } from "@/lib/utils";
import { parse } from "date-fns";
import { Check, ChevronDown, Clock, MoreHorizontal, X } from "lucide-react";

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DataTableFeatures } from "@/lib/data-table-features";
import { getInitials } from "@/lib/format";

import { statusMeta, type UserRow } from "./data";
import { SelectAll } from "./select-all";
import { SelectRow } from "./select-row";

function RoleCell({ role, team }: { role: string; team: string }) {
  return (
    <div className="grid gap-0.5">
      <span className="whitespace-nowrap">{role}</span>
      <span className="text-muted-foreground text-xs">{team}</span>
    </div>
  );
}

export function StatusBadge({ status, compact = false }: { status: UserRow["status"]; compact?: boolean }) {
  const meta = statusMeta[status];

  return (
    <Badge className={cn(compact ? "h-4.5 px-1.5 text-[11px]" : "gap-1.5 py-1", meta.badgeClass)} variant="outline">
      <span className={cn("rounded-full", compact ? "size-1" : "size-1.5", meta.dotClass)} />
      {status}
    </Badge>
  );
}

function getAvatarTone(name: string) {
  const tones = [
    "[&_[data-slot=avatar-fallback]]:bg-surface-amber-2 [&_[data-slot=avatar-fallback]]:text-ink-amber-8 after:border-outline-amber-3   ",
    "[&_[data-slot=avatar-fallback]]:bg-surface-orange-2 [&_[data-slot=avatar-fallback]]:text-ink-orange-8 after:border-outline-orange-3   ",
    "[&_[data-slot=avatar-fallback]]:bg-surface-red-2 [&_[data-slot=avatar-fallback]]:text-ink-red-8 after:border-outline-red-3   ",
    "[&_[data-slot=avatar-fallback]]:bg-surface-pink-2 [&_[data-slot=avatar-fallback]]:text-ink-pink-8 after:border-outline-pink-3   ",
    "[&_[data-slot=avatar-fallback]]:bg-surface-pink-2 [&_[data-slot=avatar-fallback]]:text-ink-pink-8 after:border-outline-pink-3   ",
    "[&_[data-slot=avatar-fallback]]:bg-surface-purple-2 [&_[data-slot=avatar-fallback]]:text-ink-purple-8 after:border-outline-purple-3   ",
    "[&_[data-slot=avatar-fallback]]:bg-surface-violet-2 [&_[data-slot=avatar-fallback]]:text-ink-violet-8 after:border-outline-violet-3   ",
    "[&_[data-slot=avatar-fallback]]:bg-surface-violet-2 [&_[data-slot=avatar-fallback]]:text-ink-violet-8 after:border-outline-violet-3   ",
    "[&_[data-slot=avatar-fallback]]:bg-surface-blue-2 [&_[data-slot=avatar-fallback]]:text-ink-blue-8 after:border-outline-blue-3   ",
    "[&_[data-slot=avatar-fallback]]:bg-surface-green-2 [&_[data-slot=avatar-fallback]]:text-ink-green-8 after:border-outline-green-3   ",
  ];

  return tones[name.length % tones.length];
}

function getLastActiveBadge(lastActive: number) {
  if (lastActive < 1) {
    return {
      className: "bg-surface-green-6 text-ink-green-8 [&>svg]:text-white",
      icon: Check,
    };
  }

  if (lastActive < 4 * 60) {
    return {
      className: "bg-surface-amber-6 text-ink-amber-8",
      icon: Clock,
    };
  }

  if (lastActive < 7 * 24 * 60) {
    return {
      className: "bg-destructive",
      icon: null,
    };
  }

  return {
    className: "bg-muted-foreground text-muted",
    icon: X,
  };
}

export function UserAvatar({ lastActive, name }: { lastActive: number; name: string }) {
  const badge = getLastActiveBadge(lastActive);
  const BadgeIcon = badge.icon;

  return (
    <Avatar size="lg" className={cn("font-medium", getAvatarTone(name))}>
      <AvatarFallback>{getInitials(name)}</AvatarFallback>
      <AvatarBadge className={badge.className}>{BadgeIcon ? <BadgeIcon /> : null}</AvatarBadge>
    </Avatar>
  );
}

function WorkspaceCell({ workspaces }: { workspaces: string[] }) {
  const [firstWorkspace, ...remainingWorkspaces] = workspaces;
  const remainingCount = remainingWorkspaces.length;

  return (
    <AvatarGroup className="*:data-[slot=avatar]:ring-0">
      {firstWorkspace ? (
        <Avatar className="after:rounded-sm">
          <AvatarFallback className="rounded-sm ring-0">{getInitials(firstWorkspace)}</AvatarFallback>
        </Avatar>
      ) : null}
      {remainingCount > 0 ? (
        <AvatarGroupCount className="ring-card rounded-sm border">+{remainingCount}</AvatarGroupCount>
      ) : null}
    </AvatarGroup>
  );
}

export function UserActions({ name, showName = false }: { name: string; showName?: boolean }) {
  return (
    <DropdownMenu>
      {showName ? (
        <DropdownMenuTrigger
          aria-label={`Open actions for ${name}`}
          className="focus-visible:ring-ring inline-flex items-center gap-1 rounded-sm text-left focus-visible:ring-2"
        >
          {name}
          <ChevronDown aria-hidden="true" className="text-muted-foreground size-3.5 shrink-0" />
        </DropdownMenuTrigger>
      ) : (
        <DropdownMenuTrigger  render={<Button aria-label={`Open actions for ${name}`}
            className="text-muted-foreground hover:bg-muted/50 rounded-md"
            size="icon"
            variant="ghost" />}>
            <MoreHorizontal />
          </DropdownMenuTrigger>
      )}
      <DropdownMenuContent align={showName ? "start" : "end"}>
        <DropdownMenuItem>View profile</DropdownMenuItem>
        <DropdownMenuItem>Edit user</DropdownMenuItem>
        <DropdownMenuItem>Manage team</DropdownMenuItem>
        <DropdownMenuItem>Resend invite</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Deactivate user</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const usersColumns: ColumnDef<DataTableFeatures, UserRow>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <div className="flex items-center justify-center">
        <SelectAll table={table} />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <SelectRow row={row} />
      </div>
    ),
    enableHiding: false,
    enableSorting: false,
  },
  {
    id: "search",
    accessorFn: (row) => `${row.name} ${row.email}`,
    filterFn: "includesString",
    enableHiding: true,
  },
  {
    accessorKey: "name",
    header: "User",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <UserAvatar name={row.original.name} lastActive={row.original.lastActive} />
        <div className="min-w-0">
          <div className="text-foreground truncate text-sm font-medium">{row.original.name}</div>
          <div className="text-muted-foreground truncate text-sm">{row.original.email}</div>
        </div>
      </div>
    ),
  },
  {
    accessorKey: "role",
    header: "Role / Team",
    filterFn: "equalsString",
    cell: ({ row }) => <RoleCell role={row.original.role} team={row.original.team} />,
  },
  {
    accessorKey: "team",
    header: "Team",
    filterFn: "equalsString",
    cell: ({ row }) => <div className="text-sm">{row.original.team}</div>,
  },
  {
    accessorKey: "workspace",
    header: "Workspace",
    filterFn: "arrIncludes",
    cell: ({ row }) => <WorkspaceCell workspaces={row.original.workspace} />,
  },
  {
    accessorKey: "status",
    header: "Status",
    filterFn: "equalsString",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  {
    id: "joinedDate",
    accessorFn: (row) => parse(row.joinedDate, "dd MMM yyyy, h:mm a", new Date()).getTime(),
    header: "Joined date",
    cell: ({ row }) => <div className="text-foreground text-sm">{row.original.joinedDate}</div>,
  },
  {
    id: "actions",
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row }) => (
      <div className="text-right">
        <UserActions name={row.original.name} />
      </div>
    ),
    enableHiding: false,
    enableSorting: false,
  },
];

// The app mark: a square in the brand color with initials, and the name next to it.
export function Brand({ name, initials, compact = false }: { name: string; initials: string; compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-tight text-foreground">
      <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-[13px] font-bold text-primary-foreground">
        {initials}
      </span>
      {!compact && <span className="truncate text-[15px]">{name}</span>}
    </span>
  );
}

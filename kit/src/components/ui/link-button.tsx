import Link from "next/link";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "./button";
import { cn } from "@/lib/utils";

type Props = VariantProps<typeof buttonVariants> & React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  /** Link that leaves the app (API download, external site): plain <a>. */
  native?: boolean;
  ref?: React.Ref<HTMLAnchorElement>;
};

// A link that looks like a button: keeps link semantics for screen readers.
export function LinkButton({ variant = "default", size = "default", className, native, href, ...props }: Props) {
  const classes = cn(buttonVariants({ variant, size, className }));
  if (native || href.startsWith("/api/") || /^https?:/.test(href)) return <a href={href} className={classes} {...props} />;
  return <Link href={href} className={classes} {...props} />;
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollToId } from "@/lib/scroll";

/**
 * Links to a homepage section. On the homepage it smooth-scrolls; elsewhere
 * (project pages) it navigates to `/#id`.
 */
export function SectionLink({
  id,
  children,
  className,
  onNavigate,
  ...rest
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">) {
  const pathname = usePathname();
  const onHome = pathname === "/";

  if (onHome) {
    return (
      <a
        href={id === "top" ? "#" : `#${id}`}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          onNavigate?.();
          scrollToId(id);
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={id === "top" ? "/" : `/#${id}`} className={className} onClick={onNavigate} {...rest}>
      {children}
    </Link>
  );
}

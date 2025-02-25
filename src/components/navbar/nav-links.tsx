"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Dashboard",
    href: "/dashboard",
  },
  {
    label: "Wizard",
    href: "/wizard",
  },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {navItems.map(item => (
        <Link
          key={item.href}
          href={item.href}
          className={cn("hover:underline", pathname === item.href ? "text-primary font-bold" : "")}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

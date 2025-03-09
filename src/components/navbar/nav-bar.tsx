import { Suspense } from "react";
import { CloudIcon } from "lucide-react";
import Link from "next/link";
import { Loading } from "@/components/shared/loading";
import { ModeToggle } from "@/components/theme/theme-toggle";
import { NavLinks } from "./nav-links";
import { UserIcon } from "./user-icon";

export function Navbar() {
  return (
    <div className="flex w-full justify-center border-b border-border bg-background py-2">
      <nav className="container flex w-full items-center justify-between p-4">
        {/* Logo */}
        <div className="flex-1">
          <Link href="/" className="inline-flex items-center justify-center gap-2 text-2xl font-bold">
            <CloudIcon className="size-8 text-primary" />
            <span className="text-xl font-bold">Save-It</span>
          </Link>
        </div>

        {/* Navigation Links - Centered */}
        <div className="flex flex-1 items-center justify-center space-x-4">
          <Suspense fallback={<Loading />}>
            <NavLinks />
          </Suspense>
        </div>

        {/* Dark Mode Toggle and User Menu */}
        <div className="flex flex-1 items-center justify-end gap-4">
          <Suspense fallback={<Loading />}>
            <ModeToggle />
          </Suspense>

          <Suspense fallback={<Loading />}>
            <UserIcon />
          </Suspense>
        </div>
      </nav>
    </div>
  );
}

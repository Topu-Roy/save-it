"use client";

import { useSignOutMutation } from "@/tanstack-query/hooks/auth";
import { User } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function HeaderUserIconDropdown({ name, email }: { name: string; email: string }) {
  const { mutate: signOut, isPending } = useSignOutMutation();
  const router = useRouter();

  function handleSignOut() {
    signOut(undefined, {
      onSettled() {
        router.refresh();
      },
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="size-8 rounded-full">
          <span className="sr-only">Open user menu</span>
          <User className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{name}</p>
            <p className="text-muted-foreground text-xs leading-none">{email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={true}>Profile</DropdownMenuItem>
        <DropdownMenuItem disabled={true}>Settings</DropdownMenuItem>
        <DropdownMenuItem
          onClick={handleSignOut}
          className="hover:bg-destructive hover:text-destructive-foreground"
        >
          {isPending ? "Signing out..." : "Sign out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

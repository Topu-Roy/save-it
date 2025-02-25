"use client";

import { useSignOutMutation } from "@/tanstack-query/hooks/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function SignOutBtn() {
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
    <Button className="hover:bg-destructive hover:text-destructive-foreground w-full" onClick={handleSignOut}>
      {isPending ? "Logging out..." : "Log out"}
    </Button>
  );
}

"use client";

import { useSignOutMutation } from "@/tanstack-query/hooks/auth";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth/auth-client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Props = {
  className?: string;
};

export function AuthStatus({ className }: Props) {
  const { mutate: signOut, isPending: signingOutPending } = useSignOutMutation();
  const { data: session, isPending } = useSession();
  const router = useRouter();

  async function handleClick() {
    if (session?.user.id) {
      signOut(undefined, {
        onSettled() {
          router.refresh();
        },
      });
    } else {
      router.push("/sign-in");
    }
  }

  return (
    <>
      {isPending ? (
        <p>Loading...</p>
      ) : session?.user?.id ? (
        <p className="text-foreground mb-4 text-lg font-semibold">{session.user.name}</p>
      ) : (
        <p className="text-foreground">You are not signed in.</p>
      )}

      <Button
        onClick={handleClick}
        variant={"outline"}
        className={cn("rounded-full px-10 py-3 font-semibold", className)}
        disabled={isPending}
      >
        {signingOutPending
          ? "Signing out..."
          : isPending
            ? "Loading..."
            : session?.user?.id
              ? "Sign out"
              : "Sign in"}
      </Button>
    </>
  );
}

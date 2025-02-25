import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/auth";

export async function checkAuth({ onError }: { onError: "redirect" | "throw" }) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user.id) {
    if (onError === "redirect") {
      return redirect("/sign-in");
    }

    throw new Error("User is not authenticated");
  }

  return session;
}

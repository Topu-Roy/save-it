import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export async function getServerSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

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

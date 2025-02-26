import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth/auth-server";

export default async function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await getServerSession();

  if (session?.user.id) {
    return redirect("/dashboard");
  }

  return <>{children}</>;
}

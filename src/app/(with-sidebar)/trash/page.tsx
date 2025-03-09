import { Suspense } from "react";
import { checkAuth } from "@/lib/auth/auth-server";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "../dashboard/_components/header";
import { TrashedFiles } from "./trashedFiles";
import { TrashedFolders } from "./trashedFolders";

export default async function TrashScreen() {
  const session = await checkAuth({ onError: "redirect" });

  return (
    <>
      <div className="flex h-screen w-full bg-background">
        <div className="flex h-full w-full flex-col">
          <Header email={session.user.email} name={session.user.name} />
          <main className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-6">
              <h1 className="text-2xl font-semibold">Trashed Items</h1>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <Suspense
                fallback={
                  <>
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Skeleton key={i} className="h-48" />
                    ))}
                  </>
                }
              >
                <TrashedFolders userId={session.user.id} />
              </Suspense>
              <Suspense
                fallback={
                  <>
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Skeleton key={i} className="h-48" />
                    ))}
                  </>
                }
              >
                <TrashedFiles userId={session.user.id} />
              </Suspense>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

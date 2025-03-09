import { Suspense } from "react";
import { checkAuth } from "@/lib/auth/auth-server";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "../_components/header";
import { AddNewFolderBtn } from "../_components/shared/add-new-folder-btn";
import { RenderFiles } from "../_components/shared/renderFiles";
import { RenderFolders } from "../_components/shared/renderFolders";
import { RenderUploadDropzone } from "../_components/shared/renderUploadDropzone";
import { UploadBtn } from "../_components/shared/uploadBtn";
import { RenderBreadcrumb } from "./_components/breadcrumb";

export default async function FolderIdScreen({ params }: { params: Promise<{ folderId: string }> }) {
  const folderId = (await params).folderId;
  const session = await checkAuth({ onError: "redirect" });

  return (
    <div className="flex h-screen w-full bg-background">
      <div className="flex h-full w-full flex-col">
        <Header email={session.user.email} name={session.user.name} />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="flex items-center justify-between pb-6">
            <h1 className="text-2xl font-semibold">My Files</h1>
            <div className="flex items-center justify-end gap-4">
              <UploadBtn />
              <AddNewFolderBtn folderId={folderId} />
            </div>
          </div>
          <Suspense fallback={<Skeleton className="w-2xs mb-4 h-8 w-1/2" />}>
            <RenderBreadcrumb folderId={folderId} userId={session.user.id} />
          </Suspense>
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
              <RenderFolders userId={session.user.id} folderId={folderId} />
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
              <RenderFiles userId={session.user.id} folderId={folderId} />
            </Suspense>
          </div>
          <RenderUploadDropzone />
        </main>
      </div>
    </div>
  );
}

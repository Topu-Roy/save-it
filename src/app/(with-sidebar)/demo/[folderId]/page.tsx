import { getFileBreadcrumbAction } from "@/actions/breadcrumb";
import { checkAuth } from "@/actions/helpers";
import { db } from "@/server/db";
import { Card } from "@/components/ui/card";

export default async function FolderIdScreen({ params }: { params: Promise<{ folderId: string }> }) {
  const folderId = (await params).folderId;
  const session = await checkAuth({ onError: "redirect" });

  const breadcrumb = await getFileBreadcrumbAction(folderId);

  const folderData = await db.folder.findFirst({
    where: {
      id: folderId,
      userId: session.user.id,
    },
    select: {
      id: true,
      name: true,
      createdAt: true,
      updatedAt: true,
      files: true,
      childFolders: {
        select: {
          id: true,
          name: true,
          createdAt: true,
          updatedAt: true,
        },
      },
    },
  });

  return (
    <>
      <Card>
        <pre>{JSON.stringify(folderData, null, 2)}</pre>
      </Card>
      <Card>
        <pre>{JSON.stringify(breadcrumb, null, 2)}</pre>
      </Card>
    </>
  );
}

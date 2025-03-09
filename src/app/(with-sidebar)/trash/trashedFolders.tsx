import { db } from "@/server/db";
import { Folder } from "./_components/folder";

export async function TrashedFolders({ userId }: { userId: string }) {
  const trashedFolders = await db.folder.findMany({
    where: {
      isTrashed: true,
      userId: userId,
    },
    select: {
      id: true,
      name: true,
      updatedAt: true,
    },
  });

  return (
    <>
      {trashedFolders.map(folder => (
        <Folder key={folder.id} folderId={folder.id} folderName={folder.name} createdAt={folder.updatedAt} />
      ))}
    </>
  );
}

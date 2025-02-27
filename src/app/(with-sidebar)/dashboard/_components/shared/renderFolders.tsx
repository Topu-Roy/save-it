import { db } from "@/server/db";
import { Folder } from "./folder";

export async function RenderFolders({ userId, folderId }: { userId: string; folderId: string | null }) {
  const folders = await db.folder.findMany({
    where: {
      userId: userId,
      parentFolderId: folderId,
    },
    select: {
      id: true,
      name: true,
      createdAt: true,
      updatedAt: true,
      userId: true,
      parentFolderId: true,
      files: true,
      parentFolder: true,
    },
  });

  return (
    <>
      {folders.map(folder => (
        <Folder key={folder.id} folderId={folder.id} folderName={folder.name} createdAt={folder.createdAt} />
      ))}
    </>
  );
}

import { db } from "@/server/db";
import { SetDropzoneFolderState } from "./dropzone-folder-state";
import { Folder } from "./folder";

export async function RenderFolders({ userId, folderId }: { userId: string; folderId: string | null }) {
  const folders = await db.folder.findMany({
    where: {
      userId: userId,
      parentFolderId: folderId,
      isTrashed: false,
    },
    select: {
      id: true,
      name: true,
      createdAt: true,
    },
  });

  return (
    <>
      <SetDropzoneFolderState folderCount={folders.length} />
      {folders.map(folder => (
        <Folder key={folder.id} folderId={folder.id} folderName={folder.name} createdAt={folder.createdAt} />
      ))}
    </>
  );
}

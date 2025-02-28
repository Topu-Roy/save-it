import { db } from "@/server/db";
import { SetDropzoneFileState } from "./dropzone-file-state";
import { File } from "./file";

export async function RenderFiles({ userId, folderId }: { userId: string; folderId: string | null }) {
  const files = await db.file.findMany({
    where: {
      userId: userId,
      parentFolderId: folderId,
      isTrashed: false,
    },
    select: {
      id: true,
      name: true,
      type: true,
      size: true,
      fileUrl: true,
      lastModified: true,
    },
  });

  return (
    <>
      <SetDropzoneFileState fileCount={files.length} />
      {files.map(file => (
        <File
          key={file.id}
          fileId={file.id}
          name={file.name}
          type={file.type}
          size={file.size}
          modified={file.lastModified}
        />
      ))}
    </>
  );
}

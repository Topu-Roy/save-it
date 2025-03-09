import { db } from "@/server/db";
import { File } from "./_components/file";

export async function TrashedFiles({ userId }: { userId: string }) {
  const trashedFiles = await db.file.findMany({
    where: {
      isTrashed: true,
      userId: userId,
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
      {trashedFiles.map(file => (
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

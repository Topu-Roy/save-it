"use server";

import { db } from "@/server/db";
import { checkAuth } from "./helpers";

export async function getAllFilesAction() {
  const session = await checkAuth({ onError: "redirect" });

  const files = await db.file.findMany({
    where: {
      userId: session.user.id,
    },
    select: {
      id: true,
      name: true,
      type: true,
      size: true,
      createdAt: true,
      parentFolderId: true,
      fileUrl: true,
      lastModified: true,
    },
  });
}

export async function createFileAction({
  name,
  size,
  type,
  parentFolderId,
  fileUrl,
}: {
  name: string;
  size: number;
  type: string;
  parentFolderId: string | null;
  fileUrl: string;
}) {
  const session = await checkAuth({ onError: "redirect" });

  const file = await db.file.create({
    data: {
      name,
      userId: session.user.id,
      size,
      type,
      fileUrl,
      parentFolderId,
    },
    select: {
      id: true,
    },
  });

  if (!file) {
    return null;
  }

  console.log("Action hit: ", file);

  return file;
}

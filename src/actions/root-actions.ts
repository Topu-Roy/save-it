"use server";

import { db } from "@/server/db";
import { checkAuth } from "./helpers";

export async function getAllRootItemsAction() {
  const session = await checkAuth({ onError: "redirect" });

  const foldersPromise = db.folder.findMany({
    where: {
      userId: session.user.id,
      parentFolderId: null,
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

  const filesPromise = db.file.findMany({
    where: {
      userId: session.user.id,
      parentFolderId: null,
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

  const [folders, files] = await Promise.all([foldersPromise, filesPromise]);

  return { folders, files };
}

"use server";

import { db } from "@/server/db";
import { checkAuth } from "./helpers";

export async function getFileBreadcrumbAction(folderId: string) {
  const session = await checkAuth({ onError: "redirect" });

  // First, get the file and its immediate parent folder
  const folder = await db.folder.findUnique({
    where: { id: folderId, userId: session.user.id },
    select: {
      id: true,
      parentFolder: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  if (!folder) {
    throw new Error("Folder not found");
  }

  // If folder has no parent folder, return just the root
  if (!folder.parentFolder) {
    return [{ id: null, name: "root" }];
  }

  // Initialize breadcrumb with folder at the end
  const breadcrumb = [{ id: folder.parentFolder.id, name: folder.parentFolder.name }];

  // Start with the immediate parent folder
  let currentFolderId = folder.parentFolder.id;

  // Loop until we reach the root (a folder with no parent)
  while (currentFolderId) {
    const folder = await db.folder.findUnique({
      where: { id: currentFolderId, userId: session.user.id },
      select: {
        id: true,
        name: true,
        parentFolderId: true,
      },
    });

    if (!folder?.parentFolderId) break;

    // Add this folder to the beginning of the breadcrumb array
    breadcrumb.unshift({ id: folder.id, name: folder.name });

    // Move up to the parent folder (if any)
    currentFolderId = folder.parentFolderId;
  }

  return breadcrumb;
}

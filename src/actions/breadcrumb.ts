"use server";

import { db } from "@/server/db";
import { checkAuth } from "./helpers";

export async function getFileBreadcrumbAction(folderId: string | null) {
  const session = await checkAuth({ onError: "redirect" });
  // Root folder breadcrumb
  const breadcrumb = [{ id: null, name: "root" }] as {
    id: string | null;
    name: string;
  }[];

  if (!folderId) return breadcrumb;

  // First, get the current folder
  const folder = await db.folder.findFirst({
    where: { id: folderId, userId: session.user.id },
    select: {
      id: true,
      name: true,
      parentFolderId: true,
    },
  });

  if (!folder) {
    throw new Error("Folder not found");
  }

  // Create an array to collect all folders in the path
  const folderPath = [];

  // Add the current folder
  folderPath.push({ id: folder.id, name: folder.name });

  // Start with the parent folder
  let currentFolderId = folder.parentFolderId;

  // Loop until we reach the root (a folder with no parent)
  while (currentFolderId) {
    const parentFolder = await db.folder.findFirst({
      where: { id: currentFolderId, userId: session.user.id },
      select: {
        id: true,
        name: true,
        parentFolderId: true,
      },
    });

    if (!parentFolder) break;

    // Add this folder to the path
    folderPath.push({ id: parentFolder.id, name: parentFolder.name });

    // Move up to the parent folder (if any)
    currentFolderId = parentFolder.parentFolderId;
  }

  // Now add the folders to the breadcrumb in reverse order (from parent to child)
  for (let i = folderPath.length - 1; i >= 0; i--) {
    breadcrumb.push(folderPath[i]);
  }

  return breadcrumb;
}

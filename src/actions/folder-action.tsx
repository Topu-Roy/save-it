"use server";

import { db } from "@/server/db";
import { revalidatePath } from "next/cache";
import { checkAuth } from "./helpers";

export async function createFolderAction({
  name,
  parentFolderId,
}: {
  name: string;
  parentFolderId: string | null;
}) {
  const session = await checkAuth({ onError: "redirect" });

  const folder = await db.folder.create({
    data: {
      name,
      userId: session.user.id,
      parentFolderId,
    },
    select: {
      id: true,
    },
  });

  if (!folder) {
    return null;
  }

  revalidatePath("/demo");

  return folder;
}

export async function getFolderDataAction({ folderId }: { folderId: string | null }) {
  const session = await checkAuth({ onError: "redirect" });

  if (!folderId) {
    return null;
  }

  const folder = await db.folder.findUnique({
    where: {
      id: folderId,
      userId: session.user.id,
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

  if (!folder) {
    return null;
  }

  return folder;
}

export async function getAllRootFoldersAction() {
  const session = await checkAuth({ onError: "redirect" });

  const folders = await db.folder.findMany({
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

  if (!folders) {
    return null;
  }

  return folders;
}

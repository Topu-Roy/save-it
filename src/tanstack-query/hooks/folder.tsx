"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { createFolderAction, getAllRootFoldersAction, getFolderDataAction } from "@/actions/folder-action";

export function useCreateFolderMutation() {
  return useMutation({
    mutationFn: async ({ name, parentFolderId }: { name: string; parentFolderId: string | null }) => {
      await createFolderAction({ name, parentFolderId });
    },
  });
}

export function useGetAllRootFoldersQuery() {
  return useQuery({
    queryKey: ["getAllRootFolders"],
    queryFn: async () => {
      const folders = await getAllRootFoldersAction();
      return folders;
    },
  });
}

export function useGetFolderDataQuery({ folderId }: { folderId: string | null }) {
  return useQuery({
    queryKey: ["getFolderData", folderId],
    queryFn: async () => {
      const folder = await getFolderDataAction({ folderId });
      return folder;
    },
    enabled: !!folderId,
  });
}

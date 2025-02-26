"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { getFileBreadcrumbAction } from "@/actions/breadcrumb";
import { createFolderAction, getAllRootFoldersAction } from "@/actions/folder-action";
import { getAllRootItemsAction } from "@/actions/root-actions";

export function useCreateFolderMutation() {
  return useMutation({
    mutationFn: async ({ name, parentFolderId }: { name: string; parentFolderId: string | null }) => {
      await createFolderAction({ name, parentFolderId });
    },
  });
}

export function useGetAllRootItemsQuery() {
  return useQuery({
    queryKey: ["getAllRootItems"],
    queryFn: async () => {
      const items = await getAllRootItemsAction();
      return items;
    },
  });
}

export function useGetBreadcrumbQuery({ fileId }: { fileId: string | null }) {
  return useQuery({
    queryKey: ["getBreadcrumb", fileId],
    queryFn: async () => {
      const items = await getFileBreadcrumbAction(fileId!);
      return items;
    },
    enabled() {
      return !!fileId;
    },
  });
}

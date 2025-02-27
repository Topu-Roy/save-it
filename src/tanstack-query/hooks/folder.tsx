"use client";

import { useMutation } from "@tanstack/react-query";
import { createFolderAction } from "@/actions/folder-action";

export function useCreateFolderMutation() {
  return useMutation({
    mutationFn: async ({ name, parentFolderId }: { name: string; parentFolderId: string | null }) => {
      await createFolderAction({ name, parentFolderId });
    },
  });
}

"use client";

import { useDeleteFolderPermanentlyMutation, useRestoreFolderMutation } from "@/tanstack-query/hooks/folder";
import { MoreVertical } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { customToast } from "@/components/shared/custom-toast";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function DropdownFolderActions({ folderId }: { folderId: string }) {
  const router = useRouter();
  const { mutateAsync: restoreFolder, isPending: isRestoreFolderPending } = useRestoreFolderMutation();
  const { mutateAsync: deleteFolderPermanently, isPending: isDeleteFolderPermanentlyPending } =
    useDeleteFolderPermanentlyMutation();

  function handleRestoreFolderClick() {
    void restoreFolder(
      {
        folderId,
      },
      {
        onSuccess(data) {
          if (!data.success) {
            if (data.error === "file-not-found") {
              return customToast({
                title: "Could not restore Folder!",
                description: "Folder not found.",
                type: "error",
                button: {
                  label: "Okay",
                  onClick: () => toast.dismiss(),
                },
              });
            }

            if (data.error === "unauthorized") {
              return customToast({
                title: "Could not restore Folder!",
                description: "Unauthorized.",
                type: "error",
                button: {
                  label: "Okay",
                  onClick: () => toast.dismiss(),
                },
              });
            }

            if (data.error === "server-error") {
              return customToast({
                title: "Could not restore Folder!",
                description: "Something went wrong.",
                type: "error",
                button: {
                  label: "Okay",
                  onClick: () => toast.dismiss(),
                },
              });
            }
          }

          customToast({
            title: "Successfully renamed!",
            description: "Folder renamed successfully.",
            type: "success",
            button: {
              label: "Okay",
              onClick: () => toast.dismiss(),
            },
          });

          router.refresh();
        },
        onError(error) {
          customToast({
            title: "Could not rename Folder!",
            description: error.message ?? "Something went wrong.",
            type: "error",
            button: {
              label: "Okay",
              onClick: () => toast.dismiss(),
            },
          });
        },
      }
    );
  }

  function handleDeleteFolderPermanentlyClick() {
    void deleteFolderPermanently(
      {
        folderId,
      },
      {
        onSuccess: data => {
          if (!data.success) {
            if (data.error === "server-error") {
              return customToast({
                title: "Could not delete folder!",
                description: "Something went wrong.",
                type: "error",
                button: {
                  label: "Okay",
                  onClick: () => toast.dismiss(),
                },
              });
            }
          }

          customToast({
            title: "Successfully deleted!",
            description: "Folder deleted successfully.",
            type: "success",
            button: {
              label: "Okay",
              onClick: () => toast.dismiss(),
            },
          });

          router.refresh();
        },
        onError(error) {
          customToast({
            title: "Could not delete folder!",
            description: error.message ?? "Something went wrong.",
            type: "error",
            button: {
              label: "Okay",
              onClick: () => toast.dismiss(),
            },
          });
        },
      }
    );
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="space-y-2 px-1.5 py-3">
          <DropdownMenuItem onClick={handleRestoreFolderClick} disabled={isRestoreFolderPending}>
            {isRestoreFolderPending ? "Restoring..." : "Restore"}
          </DropdownMenuItem>
          <DropdownMenuItem
            className="bg-destructive text-destructive-foreground hover:bg-destructive/80"
            onClick={handleDeleteFolderPermanentlyClick}
            disabled={isDeleteFolderPermanentlyPending}
          >
            {isDeleteFolderPermanentlyPending ? "Deleting..." : "Delete permanently"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

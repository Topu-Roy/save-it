"use client";

import { useDeleteFilePermanentlyMutation, useRestoreFileMutation } from "@/tanstack-query/hooks/file";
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

export function DropdownFileActions({ fileId }: { fileId: string }) {
  const router = useRouter();
  const { mutateAsync: restoreFile, isPending: isRestoreFilePending } = useRestoreFileMutation();
  const { mutateAsync: deleteFilePermanently, isPending: isDeletePending } = useDeleteFilePermanentlyMutation();

  function handleRestoreFileClick() {
    void restoreFile(
      {
        fileId,
      },
      {
        onSuccess(data) {
          if (!data.success) {
            if (data.error === "file-not-found") {
              return customToast({
                title: "Could not restore file!",
                description: "File not found.",
                type: "error",
                button: {
                  label: "Okay",
                  onClick: () => toast.dismiss(),
                },
              });
            }

            if (data.error === "server-error") {
              return customToast({
                title: "Could not restore file!",
                description: "Something went wrong.",
                type: "error",
                button: {
                  label: "Okay",
                  onClick: () => toast.dismiss(),
                },
              });
            }

            if (data.error === "unauthorized") {
              return customToast({
                title: "Could not restore file!",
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
            description: "File renamed successfully.",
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
            title: "Could not rename file!",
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

  function handleDeleteFilePermanentlyClick() {
    void deleteFilePermanently(
      {
        fileId,
      },
      {
        onSuccess: data => {
          if (!data.success) {
            if (data.error === "server-error") {
              return customToast({
                title: "Could not delete file!",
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
            description: "File deleted successfully.",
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
            title: "Could not delete file!",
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
          <DropdownMenuItem onClick={handleRestoreFileClick} disabled={isRestoreFilePending}>
            {isRestoreFilePending ? "Restoring..." : "Restore"}
          </DropdownMenuItem>
          <DropdownMenuItem
            className="bg-destructive text-destructive-foreground hover:bg-destructive/80"
            onClick={handleDeleteFilePermanentlyClick}
            disabled={isDeletePending}
          >
            {isDeletePending ? "Deleting..." : "Delete permanently"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

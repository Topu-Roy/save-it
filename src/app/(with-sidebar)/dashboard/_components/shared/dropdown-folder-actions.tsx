"use client";

import { useRef, useState } from "react";
import {
  useDeleteFilePermanentlyMutation,
  useMoveFileToTrashMutation,
  useRenameFileMutation,
} from "@/tanstack-query/hooks/file";
import {
  useDeleteFolderPermanentlyMutation,
  useMoveFolderToTrashMutation,
  useRenameFolderMutation,
} from "@/tanstack-query/hooks/folder";
import { MoreVertical } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { customToast } from "@/components/shared/custom-toast";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function DropdownFolderActions({ folderId, name }: { folderId: string; name: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const newNameRef = useRef<HTMLInputElement>(null);
  const { mutateAsync: renameFolder, isPending: isRenameFolderPending } = useRenameFolderMutation();
  const { mutateAsync: moveFolderToTrash, isPending: isMoveFolderToTrashPending } = useMoveFolderToTrashMutation();
  const { mutateAsync: deleteFolderPermanently, isPending: isDeleteFolderPermanentlyPending } =
    useDeleteFolderPermanentlyMutation();

  function handleRenameFolderClick() {
    renameFolder(
      {
        folderId,
        name: newNameRef.current?.value ?? "",
      },
      {
        onSuccess(data) {
          if (!data.success) {
            if (data.error === "name-too-long") {
              return customToast({
                title: "Could not rename Folder!",
                description: "Name too long.",
                type: "error",
                button: {
                  label: "Okay",
                  onClick: () => toast.dismiss(),
                },
              });
            }

            if (data.error === "name-too-short") {
              return customToast({
                title: "Could not rename Folder!",
                description: "Name too short.",
                type: "error",
                button: {
                  label: "Okay",
                  onClick: () => toast.dismiss(),
                },
              });
            }

            if (data.error === "server-error") {
              return customToast({
                title: "Could not rename Folder!",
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

          setIsOpen(false);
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

          setIsOpen(false);
        },
      }
    );
  }

  function handleMoveFolderToTrashClick() {
    moveFolderToTrash(
      {
        folderId,
      },
      {
        onSuccess(data) {
          if (!data.success) {
            if (data.error === "server-error") {
              return customToast({
                title: "Could not move folder to trash!",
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
            title: "Successfully moved to trash!",
            description: "Folder moved to trash successfully.",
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
            title: "Could not move folder to trash!",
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
    deleteFolderPermanently(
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
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setIsOpen(true)}>Rename</DropdownMenuItem>
          <DropdownMenuItem onClick={handleMoveFolderToTrashClick} disabled={isMoveFolderToTrashPending}>
            {isMoveFolderToTrashPending ? "Moving..." : "Move to trash"}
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

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogTitle>Rename Folder</DialogTitle>
          <DialogDescription>{name}</DialogDescription>
          <Label htmlFor="new-name">New Name</Label>
          <Input ref={newNameRef} id="new-name" placeholder="Enter new name" type="text" />
          <Button disabled={isRenameFolderPending} onClick={handleRenameFolderClick}>
            {isRenameFolderPending ? "Renaming..." : "Rename"}
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import {
  useDeleteFilePermanentlyMutation,
  useMoveFileToTrashMutation,
  useRenameFileMutation,
} from "@/tanstack-query/hooks/file";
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

export function DropdownFileActions({ fileId, name }: { fileId: string; name: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const newNameRef = useRef<HTMLInputElement>(null);
  const { mutateAsync: renameFile, isPending: isRenameFilePending } = useRenameFileMutation();
  const { mutateAsync: moveFileToTrash, isPending: isMoveFileToTrashPending } = useMoveFileToTrashMutation();
  const { mutateAsync: deleteFilePermanently, isPending: isDeletePending } = useDeleteFilePermanentlyMutation();

  function handleRenameFileClick() {
    void renameFile(
      {
        fileId,
        name: newNameRef.current?.value ?? "",
      },
      {
        onSuccess(data) {
          if (!data.success) {
            if (data.error === "name-too-long") {
              return customToast({
                title: "Could not rename file!",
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
                title: "Could not rename file!",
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
                title: "Could not rename file!",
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

          setIsOpen(false);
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

          setIsOpen(false);
        },
      }
    );
  }

  function handleMoveFileToTrashClick() {
    void moveFileToTrash(
      {
        fileId,
      },
      {
        onSuccess(data) {
          if (!data.success) {
            if (data.error === "server-error") {
              return customToast({
                title: "Could not move file to trash!",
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
            description: "File moved to trash successfully.",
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
            title: "Could not move file to trash!",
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
        <DropdownMenuContent align="end" className="space-y-2">
          <DropdownMenuItem onClick={() => setIsOpen(true)}>Rename</DropdownMenuItem>
          <DropdownMenuItem onClick={handleMoveFileToTrashClick} disabled={isMoveFileToTrashPending}>
            {isMoveFileToTrashPending ? "Moving..." : "Move to trash"}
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

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogTitle>Rename File</DialogTitle>
          <DialogDescription>{name}</DialogDescription>
          <Label htmlFor="new-name">New Name</Label>
          <Input ref={newNameRef} id="new-name" placeholder="Enter new name" type="text" />
          <Button disabled={isRenameFilePending} onClick={handleRenameFileClick}>
            {isRenameFilePending ? "Renaming..." : "Rename"}
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}

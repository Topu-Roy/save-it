"use client";

import { useRef, useState } from "react";
import { useCreateFolderMutation } from "@/tanstack-query/hooks/folder";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { customToast } from "@/components/shared/custom-toast";
import { Loading } from "@/components/shared/loading";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function AddNewFolderBtn({ folderId }: { folderId: string | null }) {
  const [open, setOpen] = useState(false);
  const { mutate: createFolder, isPending } = useCreateFolderMutation();
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  function createNewFolder() {
    createFolder(
      {
        name: inputRef.current?.value ?? "new folder",
        parentFolderId: folderId,
      },
      {
        onSettled: () => setOpen(false),
        onSuccess(data) {
          if (data.success === false) {
            customToast({
              title: "Could not create folder!",
              description: "Something went wrong.",
              type: "error",
              button: {
                label: "Okay",
                onClick: () => toast.dismiss(),
              },
            });
            return;
          }
          customToast({
            title: "Successfully created!",
            description: "Folder created successfully.",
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
            title: "Could not create folder!",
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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex h-10 items-center justify-center gap-2">
          Folder <Plus />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Folder</DialogTitle>
          <Input type="text" placeholder="Enter folder name" ref={inputRef} />
          <Button onClick={createNewFolder} disabled={isPending}>
            {isPending ? <Loading /> : "Create New Folder"}
          </Button>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <Button onClick={createNewFolder} disabled={isPending}>
            {isPending ? <Loading /> : "Create"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

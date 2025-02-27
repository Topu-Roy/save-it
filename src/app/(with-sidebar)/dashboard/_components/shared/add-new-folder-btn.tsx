"use client";

import { useRef } from "react";
import { createFolderAction } from "@/actions/folder-action";
import { Plus } from "lucide-react";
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
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="flex items-center justify-center gap-2">
          Folder <Plus />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Folder</DialogTitle>
          <Input type="text" placeholder="Enter folder name" ref={inputRef} />
          <Button
            onClick={() =>
              createFolderAction({
                name: inputRef.current?.value ?? "new folder",
                parentFolderId: folderId,
              })
            }
          >
            Create New Folder
          </Button>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <Button
            onClick={() =>
              createFolderAction({
                name: inputRef.current?.value ?? "new folder",
                parentFolderId: folderId,
              })
            }
          >
            Create
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

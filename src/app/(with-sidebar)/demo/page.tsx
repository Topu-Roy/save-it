"use client";

import { useEffect, useRef } from "react";
import { createFolderAction } from "@/actions/folder-action";
import { useGetFolderDataQuery } from "@/tanstack-query/hooks/folder";
import { useGetAllRootItemsQuery } from "@/tanstack-query/hooks/root";
import { Plus } from "lucide-react";
import { useQueryState } from "nuqs";
import { UploadButton } from "@/lib/uploadthing";
import Loading from "@/components/shared/loading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
import { Folder } from "./_components/folder";
import { Header } from "./_components/header";

export default function HomePage() {
  const { data, isLoading } = useGetAllRootItemsQuery();
  const [currentFolder, _] = useQueryState("folder");
  const { data: folderData, isLoading: folderLoading } = useGetFolderDataQuery({ folderId: currentFolder });
  const inputRef = useRef<HTMLInputElement>(null);

  const files = [
    { id: 1, name: "Project Proposal", type: "document", size: "2.5 MB", modified: "2023-06-15" },
    { id: 2, name: "Budget Spreadsheet", type: "spreadsheet", size: "1.8 MB", modified: "2023-06-14" },
    { id: 3, name: "Team Photo", type: "image", size: "4.2 MB", modified: "2023-06-13" },
    { id: 4, name: "Client Presentation", type: "presentation", size: "5.7 MB", modified: "2023-06-12" },
    { id: 5, name: "Meeting Notes", type: "document", size: "0.5 MB", modified: "2023-06-11" },
    { id: 6, name: "Product Designs", type: "folder", size: "320 MB", modified: "2023-06-10" },
  ];

  useEffect(() => {
    if (currentFolder) {
      inputRef.current?.click();
    }
  }, [currentFolder]);

  return (
    <div className="bg-background flex h-screen w-full">
      <div className="flex h-full w-full flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="flex items-center justify-between pb-6">
            <h1 className="text-2xl font-semibold">My Files</h1>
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
                        parentFolderId: currentFolder,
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
                        parentFolderId: currentFolder,
                      })
                    }
                  >
                    Create
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {/* {files.map(file => (
              <FileCard key={file.id} file={file} />
            ))} */}
            {folderData?.files.map(file => <Card key={file.id}>{JSON.stringify(file, null, 2)}</Card>)}
            {data?.folders.map(folder => (
              <Folder key={folder.id} folderId={folder.id} folderName={folder.name} createdAt={folder.createdAt} />
            ))}
          </div>
          <div>
            {isLoading ? (
              <Loading />
            ) : (
              <Card>
                <pre>{JSON.stringify(data, null, 2)}</pre>
              </Card>
            )}

            <UploadButton
              endpoint="imageUploader"
              onClientUploadComplete={res => {
                // Do something with the response
                console.log("Files: ", res);
                alert("Upload Completed");
              }}
              onUploadError={(error: Error) => {
                // Do something with the error.
                alert(`ERROR! ${error.message}`);
              }}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

"use client";

import { getFileBreadcrumbAction } from "@/actions/breadcrumb";
import { FolderIcon, MoreVertical } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryState } from "nuqs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Props = {
  folderId: string;
  folderName: string;
  createdAt: Date;
};

export function Folder({ folderId, folderName, createdAt }: Props) {
  //   const [_, setFolder] = useQueryState("folder");
  const router = useRouter();

  async function handleClick() {
    router.push(`/demo/${folderId}`);
    // setFolder(folderId);
    // const items = await getFileBreadcrumbAction(folderId);
    // console.log(items);
  }

  return (
    <Link href={`/demo/${folderId}`}>
      <Card onClick={handleClick} id={folderId}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{folderName}</CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Rename</DropdownMenuItem>
              <DropdownMenuItem>Move</DropdownMenuItem>
              <DropdownMenuItem>Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>
        <CardContent>
          <FolderIcon className="h-10 w-10 text-blue-500" />
        </CardContent>
        <CardFooter className="text-muted-foreground text-xs">
          <div className="ml-auto">{new Date(createdAt).toLocaleString()}</div>
        </CardFooter>
      </Card>
    </Link>
  );
}

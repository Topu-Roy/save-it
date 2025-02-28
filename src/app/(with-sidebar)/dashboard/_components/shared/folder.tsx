import { FolderIcon } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownFolderActions } from "./dropdown-folder-actions";

type Props = {
  folderId: string;
  folderName: string;
  createdAt: Date;
};

export function Folder({ folderId, folderName, createdAt }: Props) {
  return (
    <Card id={folderId}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="line-clamp-1 text-sm font-medium">{folderName}</CardTitle>
        <DropdownFolderActions folderId={folderId} name={folderName} />
      </CardHeader>
      <Link href={`/dashboard/${folderId}`}>
        <CardContent>
          <FolderIcon className="h-10 w-10 text-blue-500" />
        </CardContent>
        <CardFooter className="text-xs text-muted-foreground">
          <div className="ml-auto">{new Date(createdAt).toLocaleString()}</div>
        </CardFooter>
      </Link>
    </Card>
  );
}

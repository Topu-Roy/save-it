import { FileIcon, FolderIcon, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface FileCardProps {
  file: {
    id: number;
    name: string;
    type: string;
    size: string;
    modified: string;
  };
}

export function FileCard({ file }: FileCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{file.name}</CardTitle>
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
        {file.type === "folder" ? (
          <FolderIcon className="h-10 w-10 text-blue-500" />
        ) : (
          <FileIcon className="h-10 w-10 text-gray-500" />
        )}
      </CardContent>
      <CardFooter className="text-muted-foreground text-xs">
        <div>{file.size}</div>
        <div className="ml-auto">{file.modified}</div>
      </CardFooter>
    </Card>
  );
}

import { FileIcon } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownFileActions } from "./dropdown-file-actions";

type Props = {
  name: string;
  type: string;
  size: number;
  modified: Date;
  fileId: string;
};

export function File({ name, type, size, modified, fileId }: Props) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="line-clamp-1 text-sm font-medium">{name}</CardTitle>
        <DropdownFileActions fileId={fileId} name={name} />
      </CardHeader>
      <CardContent>
        <FileIcon className="h-10 w-10 text-gray-500" />
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground">
        <div className="mr-2">{size}</div> (<div>{type}</div>)
        <div className="ml-auto">{modified.toLocaleString()}</div>
      </CardFooter>
    </Card>
  );
}

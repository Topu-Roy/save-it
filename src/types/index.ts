import { type Folder } from "@prisma/client";

export type FolderType = Omit<Folder, "createdAt" | "updatedAt">;

// (alias) type Folder = {
//     name: string;
//     id: string;
//     createdAt: Date;
//     updatedAt: Date;
//     userId: string;
//     parentFolderId: string | null;
// }

import { Fragment } from "react";
import { db } from "@/server/db";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export async function RenderBreadcrumb({ folderId, userId }: { folderId: string | null; userId: string }) {
  // Root folder breadcrumb
  const breadcrumb = [{ id: null, name: "root" }] as {
    id: string | null;
    name: string;
  }[];

  if (!folderId)
    return (
      <Breadcrumb className="pb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Home</BreadcrumbLink>
          </BreadcrumbItem>

          {breadcrumb.map(breadcrumb =>
            breadcrumb.id !== null ? (
              <Fragment key={breadcrumb.id}>
                <BreadcrumbSeparator />
                <BreadcrumbItem key={breadcrumb.id}>
                  <BreadcrumbLink href={`/dashboard/${breadcrumb.id ?? ""}`}>
                    {breadcrumb.name.length > 15 ? breadcrumb.name.slice(0, 15) + "..." : breadcrumb.name}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </Fragment>
            ) : null
          )}
        </BreadcrumbList>
      </Breadcrumb>
    );

  // First, get the current folder
  const folder = await db.folder.findFirst({
    where: { id: folderId, userId },
    select: {
      id: true,
      name: true,
      parentFolderId: true,
    },
  });

  if (!folder) {
    return null;
  }

  // Create an array to collect all folders in the path
  const folderPath = [];

  // Add the current folder
  folderPath.push({ id: folder.id, name: folder.name });

  // Start with the parent folder
  let currentFolderId = folder.parentFolderId;

  // Loop until we reach the root (a folder with no parent)
  while (currentFolderId) {
    const parentFolder = await db.folder.findFirst({
      where: { id: currentFolderId, userId },
      select: {
        id: true,
        name: true,
        parentFolderId: true,
      },
    });

    if (!parentFolder) break;

    // Add this folder to the path
    folderPath.push({ id: parentFolder.id, name: parentFolder.name });

    // Move up to the parent folder (if any)
    currentFolderId = parentFolder.parentFolderId;
  }

  // Now add the folders to the breadcrumb in reverse order (from parent to child)
  for (let i = folderPath.length - 1; i >= 0; i--) {
    breadcrumb.push(folderPath[i]);
  }

  return (
    <Breadcrumb className="pb-6">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/dashboard">Home</BreadcrumbLink>
        </BreadcrumbItem>

        {breadcrumb.map(breadcrumb =>
          breadcrumb.id !== null ? (
            <Fragment key={breadcrumb.id}>
              <BreadcrumbSeparator />
              <BreadcrumbItem key={breadcrumb.id}>
                <BreadcrumbLink href={`/dashboard/${breadcrumb.id ?? ""}`}>
                  {breadcrumb.name.length > 15 ? breadcrumb.name.slice(0, 15) + "..." : breadcrumb.name}
                </BreadcrumbLink>
              </BreadcrumbItem>
            </Fragment>
          ) : null
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

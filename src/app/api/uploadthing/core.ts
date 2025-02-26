import { db } from "@/server/db";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { getServerSession } from "@/lib/auth/auth-server";

const f = createUploadthing();

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  imageUploader: f({
    image: {
      /**
       * For full list of options and defaults, see the File Route API reference
       * @see https://docs.uploadthing.com/file-routes#route-config
       */
      maxFileSize: "4MB",
      maxFileCount: 1,
    },
  })
    // Set permissions and file types for this FileRoute
    .middleware(async ({ req }) => {
      const url = new URL(req.url);
      const folderId = url.searchParams.get("folderId");

      // This code runs on your server before upload
      const session = await getServerSession();

      // If you throw, the user will not be able to upload
      if (!session?.user.id) throw new UploadThingError("Unauthorized");

      // Whatever is returned here is accessible in onUploadComplete as `metadata`
      return { userId: session.user.id, folderId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload

      const newFile = await db.file.create({
        data: {
          name: file.name,
          userId: metadata.userId,
          size: file.size,
          type: file.type,
          fileUrl: file.ufsUrl,
          parentFolderId: metadata.folderId,
        },
        select: {
          id: true,
        },
      });

      // !!! Whatever is returned here is sent to the client side `onClientUploadComplete` callback
      return { uploadedBy: metadata.userId, fileId: newFile.id };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;

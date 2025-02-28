"use client";

import { shouldShowUploadDropzoneAtom } from "@/state/options";
import { useAtomValue } from "jotai";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { UploadDropzone } from "@/lib/uploadthing";
import { cn } from "@/lib/utils";
import { customToast } from "@/components/shared/custom-toast";

export function RenderUploadDropzone() {
  const show = useAtomValue(shouldShowUploadDropzoneAtom);
  const router = useRouter();

  return (
    <div className="flex w-full flex-col items-center justify-center">
      {show ? (
        <>
          <p className="py-8 text-2xl font-semibold">No files or folders yet.</p>

          <UploadDropzone
            className="border-border bg-background ut-button:bg-primary ut-button:text-primary-foreground ut-button:hover:bg-primary/90 ut-button:focus-visible:ring-ring ut-label:text-foreground ut-upload-icon:text-muted-foreground ut-allowed-types:text-muted-foreground h-[40dvh] w-[60dvw] border-4 border-dashed"
            endpoint={"imageUploader"}
            onClientUploadComplete={() => {
              customToast({
                title: "Successfully uploaded!",
                description: "Image uploaded successfully.",
                type: "success",
                button: {
                  label: "Okay",
                  onClick: () => toast.dismiss(),
                },
              });

              router.refresh();
            }}
            onUploadError={(error: Error) => {
              customToast({
                title: "Error while uploading.",
                description: error.message ?? "Something went wrong. Please try again.",
                type: "error",
                button: {
                  label: "Okay",
                  onClick: () => toast.dismiss(),
                },
              });
            }}
            config={{
              cn: cn,
            }}
          />
        </>
      ) : null}
    </div>
  );
}

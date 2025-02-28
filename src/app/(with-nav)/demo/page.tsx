"use client";

import { UploadDropzone } from "@/lib/uploadthing";
import { cn } from "@/lib/utils";

export default function Demo() {
  return (
    <>
      <UploadDropzone
        className="border-border bg-background ut-button:bg-primary ut-button:text-primary-foreground ut-button:hover:bg-primary/90 ut-button:focus-visible:ring-ring ut-label:text-foreground ut-upload-icon:text-muted-foreground ut-allowed-types:text-muted-foreground h-[40dvh] max-w-[40dvw] border-4 border-dashed"
        endpoint={"imageUploader"}
        onClientUploadComplete={res => {
          console.log("Files: ", res);
          alert("Upload Completed");
        }}
        onUploadError={(error: Error) => {
          alert(`ERROR! ${error.message}`);
        }}
        config={{
          cn: cn,
        }}
      />
    </>
  );
}

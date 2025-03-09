"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { UploadButton } from "@/lib/uploadthing";
import { cn } from "@/lib/utils";
import { customToast } from "@/components/shared/custom-toast";
import { Loading } from "@/components/shared/loading";

export function UploadBtn() {
  const router = useRouter();

  return (
    <UploadButton
      endpoint="imageUploader"
      className="ut-container:inline-flex ut-button:inline-flex ut-button:h-10 ut-button:w-auto ut-button:items-center ut-button:justify-center ut-button:rounded-md ut-button:bg-primary ut-button:px-4 ut-button:py-0 ut-button:text-sm ut-button:font-medium ut-button:text-primary-foreground ut-button:ring-offset-background ut-button:transition-colors ut-button:hover:bg-primary/90 ut-button:focus-visible:outline-none ut-button:focus-visible:ring-2 ut-button:focus-visible:ring-ring ut-button:focus-visible:ring-offset-2 ut-button:disabled:pointer-events-none ut-button:disabled:opacity-50 ut-allowed-content:hidden ut-label:text-sm ut-label:font-medium ut-button:ut-readying:bg-primary/70 ut-button:ut-uploading:bg-primary/50"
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
      content={{
        button({ ready }) {
          if (ready)
            return (
              <div className="flex items-center justify-center gap-2">
                Upload <Plus size={16} />
              </div>
            );

          return <Loading />;
        },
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
  );
}

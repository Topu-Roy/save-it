"use client";

import { toast } from "sonner";

type Props = {
  loadingText: string;
  for: "restore" | "rename" | "delete" | "trash";
};

export function CustomPromiseToast({ loadingText }: Props) {
  const myPromise = new Promise<{ name: string }>(resolve => {
    setTimeout(() => {
      resolve({ name: "My toast" });
    }, 3000);
  });

  return toast.promise(myPromise, {
    loading: loadingText,
    success: (data: { name: string }) => {
      return {
        message: `${data.name} toast has been added`,
        description: "Custom description for the success state",
      };
    },
    error: "Error",
  });
}

"use client";

import { useEffect } from "react";
import { fileCountAtom, shouldShowUploadDropzoneAtom } from "@/state/options";
import { useSetAtom } from "jotai";

type Props = {
  fileCount: number;
};

export function SetDropzoneFileState({ fileCount }: Props) {
  const setFileCount = useSetAtom(fileCountAtom);

  useEffect(() => {
    setFileCount(fileCount);
  }, [fileCount]);

  return null;
}

"use client";

import { useEffect } from "react";
import { folderCountAtom } from "@/state/options";
import { useSetAtom } from "jotai";

type Props = {
  folderCount: number;
};

export function SetDropzoneFolderState({ folderCount }: Props) {
  const setFolderCount = useSetAtom(folderCountAtom);

  useEffect(() => {
    setFolderCount(folderCount);
  }, [folderCount, setFolderCount]);

  return null;
}

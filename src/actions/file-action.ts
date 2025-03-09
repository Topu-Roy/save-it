"use server";

import { db } from "@/server/db";
import { checkAuth } from "./helpers";

type RenameFileActionReturnTypes =
  | {
      error: "server-error" | "name-too-short" | "name-too-long";
      success: false;
    }
  | {
      error: null;
      success: true;
    };

export async function renameFileAction({
  fileId,
  name,
}: {
  fileId: string;
  name: string;
}): Promise<RenameFileActionReturnTypes> {
  const session = await checkAuth({ onError: "redirect" });

  if (!name) {
    return {
      error: "server-error",
      success: false,
    };
  }

  if (name.length < 3) {
    return {
      error: "name-too-short",
      success: false,
    };
  }

  if (name.length > 20) {
    return {
      error: "name-too-long",
      success: false,
    };
  }

  const file = await db.file.update({
    where: {
      id: fileId,
      userId: session.user.id,
    },
    data: {
      name,
    },
    select: {
      id: true,
    },
  });

  if (!file) {
    return {
      error: "server-error",
      success: false,
    };
  }

  return {
    error: null,
    success: true,
  };
}

type DeleteFilePermanentlyActionReturnTypes =
  | {
      error: "server-error";
      success: false;
    }
  | {
      error: null;
      success: true;
    };

export async function deleteFilePermanentlyAction({
  fileId,
}: {
  fileId: string;
}): Promise<DeleteFilePermanentlyActionReturnTypes> {
  const session = await checkAuth({ onError: "redirect" });

  if (!fileId) {
    return {
      error: "server-error",
      success: false,
    };
  }

  const file = await db.file.delete({
    where: {
      id: fileId,
      userId: session.user.id,
    },
    select: {
      id: true,
    },
  });

  if (!file) {
    return {
      error: "server-error",
      success: false,
    };
  }

  return {
    error: null,
    success: true,
  };
}

type MoveFileToTrashActionReturnTypes =
  | {
      error: "server-error";
      success: false;
    }
  | {
      error: null;
      success: true;
    };

export async function moveFileToTrashAction({
  fileId,
}: {
  fileId: string;
}): Promise<MoveFileToTrashActionReturnTypes> {
  const session = await checkAuth({ onError: "redirect" });

  if (!fileId) {
    return {
      error: "server-error",
      success: false,
    };
  }

  const file = await db.file.update({
    where: {
      id: fileId,
      userId: session.user.id,
    },
    data: {
      isTrashed: true,
    },
    select: {
      id: true,
    },
  });

  if (!file) {
    return {
      error: "server-error",
      success: false,
    };
  }

  return {
    error: null,
    success: true,
  };
}

type RestoreFileActionReturnTypes =
  | {
      error: "server-error" | "file-not-found" | "unauthorized";
      success: false;
    }
  | {
      error: null;
      success: true;
    };

export async function restoreFileAction({ fileId }: { fileId: string }): Promise<RestoreFileActionReturnTypes> {
  const session = await checkAuth({ onError: "redirect" });

  if (!fileId) {
    return {
      error: "server-error",
      success: false,
    };
  }

  const file = await db.file.update({
    where: {
      id: fileId,
      userId: session.user.id,
    },
    data: {
      isTrashed: false,
    },
    select: {
      id: true,
    },
  });

  if (!file) {
    return {
      error: "file-not-found",
      success: false,
    };
  }

  return {
    error: null,
    success: true,
  };
}

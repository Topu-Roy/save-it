"use server";

import { db } from "@/server/db";
import { checkAuth } from "./helpers";

type CreateFolderActionReturnTypes =
  | {
      error: "server-error" | "name-too-short" | "name-too-long";
      success: false;
    }
  | {
      error: null;
      success: true;
    };

export async function createFolderAction({
  name,
  parentFolderId,
}: {
  name: string;
  parentFolderId: string | null;
}): Promise<CreateFolderActionReturnTypes> {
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

  const folder = await db.folder.create({
    data: {
      name,
      userId: session.user.id,
      parentFolderId,
    },
    select: {
      id: true,
    },
  });

  if (!folder) {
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

type RenameFolderActionReturnTypes =
  | {
      error: "name-too-short" | "name-too-long" | "server-error";
      success: false;
    }
  | {
      error: null;
      success: true;
    };

export async function renameFolderAction({
  folderId,
  name,
}: {
  folderId: string;
  name: string;
}): Promise<RenameFolderActionReturnTypes> {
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

  const folder = await db.folder.update({
    where: {
      id: folderId,
      userId: session.user.id,
    },
    data: {
      name,
    },
    select: {
      id: true,
    },
  });

  if (!folder) {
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

type DeleteFolderPermanentlyActionReturnTypes =
  | {
      error: "server-error";
      success: false;
    }
  | {
      error: null;
      success: true;
    };

export async function deleteFolderPermanentlyAction({
  folderId,
}: {
  folderId: string;
}): Promise<DeleteFolderPermanentlyActionReturnTypes> {
  const session = await checkAuth({ onError: "redirect" });

  if (!folderId) {
    return {
      error: "server-error",
      success: false,
    };
  }

  const folder = await db.folder.delete({
    where: {
      id: folderId,
      userId: session.user.id,
    },
    select: {
      id: true,
    },
  });

  if (!folder) {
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

type MoveFolderToTrashActionReturnTypes =
  | {
      error: "server-error";
      success: false;
    }
  | {
      error: null;
      success: true;
    };

export async function moveFolderToTrashAction({
  folderId,
}: {
  folderId: string;
}): Promise<MoveFolderToTrashActionReturnTypes> {
  const session = await checkAuth({ onError: "redirect" });

  if (!folderId) {
    return {
      error: "server-error",
      success: false,
    };
  }

  const folder = await db.folder.update({
    where: {
      id: folderId,
      userId: session.user.id,
    },
    data: {
      isTrashed: true,
    },
    select: {
      id: true,
    },
  });

  if (!folder) {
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

type RestoreFolderActionReturnTypes =
  | {
      error: "server-error" | "file-not-found" | "unauthorized";
      success: false;
    }
  | {
      error: null;
      success: true;
    };

export async function restoreFolderAction({
  folderId,
}: {
  folderId: string;
}): Promise<RestoreFolderActionReturnTypes> {
  const session = await checkAuth({ onError: "redirect" });

  if (!folderId) {
    return {
      error: "server-error",
      success: false,
    };
  }

  try {
    const folder = await db.folder.update({
      where: {
        id: folderId,
        userId: session.user.id,
      },
      data: {
        isTrashed: false,
      },
      select: {
        id: true,
      },
    });

    if (!folder) {
      return {
        error: "file-not-found",
        success: false,
      };
    }
  } catch (error) {
    if (error instanceof Error) {
      return {
        error: "server-error",
        success: false,
      };
    }
  }

  return {
    error: null,
    success: true,
  };
}

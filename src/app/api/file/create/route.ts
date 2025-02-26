import { checkAuth } from "@/actions/helpers";
import { db } from "@/server/db";
import { NextRequest } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string(),
  size: z.number(),
  type: z.string(),
  fileUrl: z.string(),
  parentFolderId: z.string().nullish(),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  console.log(body);

  const parsedBody = schema.safeParse(body);

  if (!parsedBody.success) {
    return Response.json({ error: parsedBody.error.message }, { status: 400 });
  }

  const session = await checkAuth({ onError: "redirect" });

  const file = await db.file.create({
    data: {
      name: parsedBody.data.name,
      size: parsedBody.data.size,
      type: parsedBody.data.type,
      fileUrl: parsedBody.data.fileUrl,
      parentFolderId: parsedBody.data.parentFolderId,
      userId: session.user.id,
    },
    select: {
      id: true,
    },
  });

  if (!file) {
    return Response.json({ error: "server-error" }, { status: 500 });
  }

  return file;
}

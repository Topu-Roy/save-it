"use server";

import { db } from "@/server/db";
import { unstable_cache as cache, revalidateTag } from "next/cache";
import { after } from "next/server";
import type { z } from "zod";
import { checkAuth } from "./helpers";
import { createDayActionSchema } from "./schemas";

export async function getDaysAction() {
  const session = await checkAuth({ onError: "redirect" });

  const getCachedDays = cache(
    async (userId: string) => {
      const days = await db.day.findMany({
        where: {
          userId,
        },
        select: {
          date: true,
          score: true,
          note: true,
          watchedPorn: true,
          masturbated: true,
          usedSocialMedia: true,
          playedVideoGames: true,
          eatenJunkFood: true,
          listenedToMusic: true,
          doneProfessionalWork: true,
          hadGoodSleep: true,
          maintainedGoodHygiene: true,
          exercised: true,
          doneChores: true,
        },
        orderBy: { date: "asc" },
      });

      return days;
    },
    [`all_days_cache_${session.user.id}`],
    {
      revalidate: 60 * 60 * 24, // 24 hours
      tags: [`all_days_cache_${session.user.id}`],
    }
  );

  const daysArr = await getCachedDays(session.user.id);

  if (!daysArr || daysArr.length === 0) {
    return null;
  }

  return daysArr;
}

export async function getLatest2DaysAction() {
  const session = await checkAuth({ onError: "redirect" });

  const getLatestCachedDay = cache(
    async (userId: string) => {
      const latestDay = await db.day.findMany({
        where: { userId },
        orderBy: { date: "desc" },
        select: {
          date: true,
          score: true,
          watchedPorn: true,
          masturbated: true,
          usedSocialMedia: true,
          playedVideoGames: true,
          eatenJunkFood: true,
          listenedToMusic: true,
          doneProfessionalWork: true,
          hadGoodSleep: true,
          maintainedGoodHygiene: true,
          exercised: true,
          doneChores: true,
        },
        take: 2,
      });

      return latestDay;
    },
    [`latest_day_cache_${session.user.id}`],
    {
      revalidate: 60 * 60 * 24, // 24 hours
      tags: [`latest_day_cache_${session.user.id}`],
    }
  );

  const latestDay = await getLatestCachedDay(session.user.id);

  if (!latestDay || latestDay.length === 0) {
    return null;
  }

  return latestDay;
}

type CreateDayActionReturnType =
  | { error: null; success: true }
  | { error: "validation-error" | "day-already-created" | "server-error"; success: false };

export async function createDayAction(
  options: z.infer<typeof createDayActionSchema>,
  note?: string
): Promise<CreateDayActionReturnType> {
  const session = await checkAuth({ onError: "redirect" });

  const { error, data: parsedData } = createDayActionSchema.safeParse({ ...options });

  if (error) {
    return { error: "validation-error", success: false };
  }

  const latestDay = await db.day.findFirst({
    where: { userId: session.user.id },
    select: { date: true },
    orderBy: { date: "desc" },
  });

  if (latestDay) {
    const today = new Date();
    const latestDayDate = new Date(latestDay.date);
    if (latestDayDate.getDate() === today.getDate()) {
      return { error: "day-already-created", success: false };
    }
  }

  const createdDay = await db.day.create({
    data: {
      userId: session.user.id,
      ...parsedData.negativeOptions,
      ...parsedData.positiveOptions,
      score: 0,
      note,
    },
    select: {
      id: true,
    },
  });

  if (createdDay) {
    after(() => {
      revalidateTag(`all_days_cache_${session.user.id}`);
      revalidateTag(`latest_day_cache_${session.user.id}`);
      revalidateTag(`most_recent_day_cache_${session.user.id}`);
    });

    return { success: true, error: null };
  }

  return { success: false, error: "server-error" };
}

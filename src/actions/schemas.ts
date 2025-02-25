import { z } from "zod";

export const createDayActionSchema = z.object({
  negativeOptions: z.object({
    watchedPorn: z.boolean(),
    masturbated: z.boolean(),
    usedSocialMedia: z.boolean(),
    playedVideoGames: z.boolean(),
    eatenJunkFood: z.boolean(),
    listenedToMusic: z.boolean(),
  }),
  positiveOptions: z.object({
    doneProfessionalWork: z.boolean(),
    hadGoodSleep: z.boolean(),
    maintainedGoodHygiene: z.boolean(),
    exercised: z.boolean(),
    doneChores: z.boolean(),
  }),
});

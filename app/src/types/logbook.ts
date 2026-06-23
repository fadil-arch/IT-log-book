import { z } from 'zod';

export const dailyLogSchema = z.object({
  log_date: z.string().refine(val => !isNaN(Date.parse(val)), { message: "Provide a valid target timestamp." }),
  activity_description: z.string().min(20, "Descriptions must contain at least 20 contextual characters."),
  learnings: z.string().min(10, "Summary of core learnings must contain at least 10 characters."),
});

export type DailyLogFormValues = z.infer<typeof dailyLogSchema>;
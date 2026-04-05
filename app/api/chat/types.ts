import { z } from "zod";

export const moodResponseSchema = z.object({
  song: z
    .string()
    .optional()
    .describe("Identify the song the lyrics came from if possible"),
  mood: z
    .array(z.string())
    .describe(
      "The different moods the lyrics are portraying. Such as high-energy happiness, confident, triumph, profound sadness, anxiety, and serene relaxation",
    )
    .max(3),
  reasoning: z
    .string()
    .describe("Why did you assign these moods to the lyrics"),
});

export type MoodResponse = z.infer<typeof moodResponseSchema>;

export interface Message {
  role: "user" | "model";
  text: MoodResponse | string;
}

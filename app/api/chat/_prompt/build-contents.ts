import type { Message } from "../types";

/**
 * Gemini's `contents` wire format. Every `text` field is a string —
 * MoodResponse objects get JSON.stringify'd so the model sees the exact
 * JSON shape it should produce.
 */
export interface GeminiContent {
  role: "user" | "model";
  parts: { text: string }[];
}

function toContent(message: Message): GeminiContent {
  const text =
    typeof message.text === "string"
      ? message.text
      : JSON.stringify(message.text);

  return { role: message.role, parts: [{ text }] };
}

/**
 * Convert the typed few-shot examples into Gemini's `contents` array and
 * append the user's new lyric as the final user turn.
 */
export function buildContents(
  fewShot: Message[],
  userLyric: string,
): GeminiContent[] {
  return [
    ...fewShot.map(toContent),
    { role: "user", parts: [{ text: userLyric }] },
  ];
}

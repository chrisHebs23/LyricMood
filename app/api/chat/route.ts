import { ai } from "./_lib/gemini-client";
import { FEW_SHOT_EXAMPLE } from "./_prompt/few-shot";
import { buildContents } from "./_prompt/build-contents";
import { moodResponseSchema } from "./types";
import z from "zod";
import { systemInstruction } from "@/app/constants/systemInstructions";

export async function POST(request: Request) {
  const { messages } = await request.json();

  const contents = buildContents(FEW_SHOT_EXAMPLE, messages);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents,
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(moodResponseSchema),
    },
  });

  return Response.json({ text: response.text });
}

/*
    TODO:
    Step-1: set up env for gemini - DONE
    Step-2: create interfaces for formatted response - done
    Step-3: create few shot prompt - done
    Step-4: Set up gemini function -
    Step-5: Test function works
    Step-6: Write unit tests
    Step-7: Make calls from page.tsx

*/

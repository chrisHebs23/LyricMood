import { Message } from "../types";

export const FEW_SHOT_EXAMPLE: Message[] = [
  {
    role: "user",
    text: "I see trees of green, red roses too / I see them bloom for me and you...",
  },
  {
    role: "model",
    text: {
      song: "What a Wonderful World",
      mood: ["serene relaxation", "gratitude", "wonder"],
      reasoning:
        "Imagery of nature and shared beauty conveys calm appreciation and quiet joy rather than high-energy emotion.",
    },
  },
  {
    role: "user",
    text: "Cause sometimes you feel tired, feel weak / And when you feel weak, you feel like you wanna just give up / But you gotta search within you, you gotta find that inner strength",
  },
  {
    role: "model",
    text: {
      song: "Till I Collapse",
      mood: ["Resilience", "Vulnerability", "Determination"],
      reasoning:
        "The progression from exhaustion and vulnerability to the internal discovery of power conveys a shift from weary resignation to resilient determination.",
    },
  },
];

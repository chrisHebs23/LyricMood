"use client";

import { HeroSection } from "@/components/ui/HeroSection";
import TopBar from "@/components/ui/TopBat";
import { useState } from "react";
import { Message, MoodResponse } from "./api/chat/types";
import { ChatSection } from "@/components/ui/ChatSection";
import PromptBar from "@/components/ui/PropmtBar";

export default function Home() {
  const [input, setInput] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const hasMessages = messages.length > 0;

  async function handleSubmit() {
    const lyric = input.trim();
    if (!lyric || loading) return;

    const userMessage: Message = { role: "user", text: lyric };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: lyric }),
      });

      if (!res.ok) throw new Error("Failed to analyze lyrics");

      const data = await res.json();
      const parsed: MoodResponse = JSON.parse(data.text);
      const modelMessage: Message = { role: "model", text: parsed };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      const errorMessage: Message = {
        role: "model",
        text: {
          mood: ["error"],
          reasoning:
            error instanceof Error ? error.message : "Something went wrong",
        },
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-screen flex flex-col bg-[#0e0e11]">
      <TopBar />
      <main className="flex flex-col w-full h-full justify-center items-center">
        {!hasMessages ? (
          <div
            className={`${hasMessages ? "opacity-0 -translate-y-4 pointer-events-none" : ""}  flex w-1/3 h-full `}
          >
            <HeroSection
              value={input}
              onChange={setInput}
              onSubmit={handleSubmit}
            />
          </div>
        ) : (
          <div
            className={`
              ${
                hasMessages
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }
                w-full h-full px-10
            `}
          >
            <ChatSection messages={messages} loading={loading} />
          </div>
        )}

        <div className="w-full">
          <PromptBar
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            loading={loading}
          />
        </div>
      </main>
    </div>
  );
}

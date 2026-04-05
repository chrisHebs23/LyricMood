"use client";

import { Message } from "@/app/api/chat/types";
import { getMoodEmoji } from "@/app/constants/systemInstructions";
interface ChatSectionProps {
  messages: Message[];
  loading?: boolean;
}

export function ChatSection({ messages, loading }: ChatSectionProps) {
  const pillColors = [
    "bg-purple-500/20 text-purple-300",
    "bg-emerald-500/20 text-emerald-300",
    "bg-amber-500/20 text-amber-300",
  ];

  function isUserRole(role: string): boolean {
    return role === "user";
  }
  return (
    <div className=" flex flex-col text-[10px] tracking-[1.5px] w-full h-full ">
      {messages.map((message, index) => (
        <div
          key={index}
          className={`${isUserRole(message.role) ? "self-end items-end" : "self-start"} flex flex-col `}
        >
          <p className="text-[10px] tracking-[1.5px] uppercase text-white/25 font-medium">
            {isUserRole(message.role) ? "you" : "lyricmood"}
          </p>
          <div
            className={`${isUserRole(message.role) ? "max-w-[84%] bg-white/5  rounded-br-sm  text-[13px] text-white/75 leading-relaxed" : "max-w-[90%] bg-white/3  rounded-bl-sm"} border border-white/9 rounded-2xl `}
          >
            {typeof message.text === "string" ? (
              <div className="py-2 px-3">{message.text}</div>
            ) : (
              <div>
                {message.text.song && (
                  <div className="flex items-center gap-3 border-b border-white/[0.07]">
                    <p className="text-[14px] font-medium text-white leading-tight px-4 py-3.5 flex items-center">
                      <span className="text-2xl leading-none">
                        {getMoodEmoji(message.text.mood[0])}
                      </span>
                      {message.text.song}
                    </p>
                  </div>
                )}
                <div className="flex gap-1 flex-wrap mt-1 border-b border-white/[0.07] px-4 py-3.5">
                  {message.text.mood.map((mood, moodIndex) => (
                    <span
                      key={mood}
                      className={`${pillColors[moodIndex % pillColors.length]} rounded-full px-2 py-0.5`}
                    >
                      {mood}
                    </span>
                  ))}
                </div>
                <div className="px-4 py-3.5">
                  <p className="text-[16px] tracking-[2px] uppercase text-white/22 font-medium mb-1.5">
                    Emotional arc
                  </p>
                  <p className="text-[12px] text-white/40  leading-relaxed">
                    {message.text.reasoning}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
      {loading && (
        <div className="self-start flex flex-col">
          <p className="text-[10px] tracking-[1.5px] uppercase text-white/25 font-medium">
            lyricmood
          </p>
          <div className="border border-white/9 rounded-2xl rounded-bl-sm bg-white/3 px-4 py-3">
            <span className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-amber-400/60 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

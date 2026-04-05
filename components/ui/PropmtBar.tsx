"use client";

import { useRef, useEffect } from "react";

type Props = {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  loading: boolean;
};

export default function PromptBar({
  value,
  onChange,
  onSubmit,
  loading,
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea as user types
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 180) + "px";
  }, [value]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  }

  const canSubmit = value.trim().length > 0 && !loading;

  return (
    <div className="flex-shrink-0 border-t border-white/[0.07] px-4 py-3 bg-[#0e0e11]">
      <div
        className="
          flex items-end gap-3
          bg-white/[0.05] border border-white/10
          rounded-2xl px-4 py-2.5
          focus-within:border-amber-400/25
          transition-colors duration-200
        "
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste lyrics here…"
          rows={1}
          className="
            flex-1 bg-transparent resize-none outline-none
            text-[13px] text-white/80 placeholder:text-white/20
            leading-relaxed min-h-[28px] max-h-[180px]
            overflow-y-auto
          "
        />

        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          aria-label="Send"
          className="
            flex-shrink-0 self-end mb-0.5
            w-9 h-9 rounded-xl
            flex items-center justify-center
            transition-all duration-200
            bg-amber-400 hover:bg-amber-300 active:scale-95
            disabled:bg-white/10 disabled:cursor-not-allowed
          "
        >
          {loading ? (
            <span className="flex gap-0.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-1 h-1 rounded-full bg-black/40 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </span>
          ) : (
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={canSubmit ? "text-black" : "text-white/20"}
            >
              <path
                d="M7 11V3M3 7l4-4 4 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>

      <p className="text-center text-[10px] text-white/15 mt-2">
        Enter to send · Shift+Enter for new line
      </p>
    </div>
  );
}

import { MusicalNoteIcon } from "@heroicons/react/24/solid";

export default function TopBar() {
  return (
    <div className="flex justify-between items-center w-full border-b border-white/[0.07] px-10">
      <div
        className="flex items-center gap-2 py-4
border-b border-white/[0.07]"
      >
        <div
          className="rounded-lg bg-amber-400/10 border border-amber-400/20
flex items-center justify-center text-sm"
        >
          <MusicalNoteIcon className="size-7 p-1" />
        </div>
        <p className="text-2xl font-medium text-white/90 tracking-tight">
          LyricMood
        </p>
      </div>
      <div>
        <div className="text-[10px] text-white/30 border border-white/10 px-3 py-1 rounded-full hover:text-white hover:border-white">
          <p>Gemini 2.0 Flash</p>
        </div>
      </div>
    </div>
  );
}

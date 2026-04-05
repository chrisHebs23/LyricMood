"use client";

interface HeroSectionProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
}

const exampleQuestions = [
  "I used to rule the world",
  "Is this the real life?",
  "We don't need no education / We don't need no thought control",
];

export function HeroSection({ value, onChange, onSubmit }: HeroSectionProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center transition-all duration-500 ease-in-out opacity-100 translate-y-0 h-full w-1/3 gap-3 ">
      <h4 className="text-2xl tracking-[2.5px] uppercase text-amber-400/80 font-medium 5">
        mood analysis
      </h4>
      <h1 className="font-serif text-5xl font-bold leading-[1.1] tracking-tight text-white">
        What does your <em className="text-amber-400">music</em> feel?
      </h1>
      <p className="text-md text-white/40 max-w-xs leading-relaxed ">
        Paste any lyrics and get an instant mood breakdown — genre, energy,
        emotional arc, and more.
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        {exampleQuestions.map((lyric, index) => (
          <button
            key={index}
            className="text-[11px] text-white/35 border border-white/10 bg-white/3
px-4 py-1.25 rounded-full cursor-pointer truncate max-w-50
hover:bg-white/[0.07] hover:text-white/65 hover:border-white/20
transition-all duration-200 text-ellipsis overflow-hidden"
            onClick={(e) => {
              e?.preventDefault();
              onChange(lyric);
              onSubmit();
            }}
          >
            {lyric}
          </button>
        ))}
      </div>
    </div>
  );
}

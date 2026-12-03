"use client";

import { ChevronLeft, ChevronRight } from "@/utils/icons/navigation";

interface SliderButtonProps {
  direction: "left" | "right";
  onClick: () => void;
}

export const SliderButton = ({ direction, onClick }: SliderButtonProps) => {
  const isLeft = direction === "left";

  const baseClasses = `
    absolute top-1/2 -translate-y-1/2 z-40 h-11 w-11 rounded-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200/80 dark:border-white/15 shadow-lg transition-all duration-300 hover:bg-[#4A3728] dark:hover:bg-[#D4B896] hover:border-[#4A3728] dark:hover:border-[#D4B896] hover:scale-105 active:scale-95 flex items-center justify-center group/btn hidden md:flex cursor-pointer opacity-85 hover:opacity-100
  `;

  const directionClasses = isLeft
    ? "left-2"
    : "right-2";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClasses} ${directionClasses} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728]`}
      aria-label={isLeft ? "Ver elementos anteriores" : "Ver elementos siguientes"}
    >
      <div className="relative overflow-hidden flex items-center justify-center">
        {isLeft ? (
          <ChevronLeft className="w-5 h-5 text-zinc-700 dark:text-zinc-200 group-hover/btn:text-white dark:group-hover/btn:text-zinc-950 transition-colors duration-200" aria-hidden="true" />
        ) : (
          <ChevronRight className="w-5 h-5 text-zinc-700 dark:text-zinc-200 group-hover/btn:text-white dark:group-hover/btn:text-zinc-950 transition-colors duration-200" aria-hidden="true" />
        )}
      </div>
    </button>
  );
};

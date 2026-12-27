"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import type { SeoFaqItem } from "@/utils/seo-content";

interface ServiceFaqSectionProps {
  title?: string;
  faqs: SeoFaqItem[];
}

export function ServiceFaqSection({
  title = "Preguntas frecuentes",
  faqs,
}: ServiceFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="py-10 md:py-16 bg-white dark:bg-[#050505] border-t border-zinc-100 dark:border-zinc-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="text-center space-y-1">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#4A3728] dark:text-[#D4B896]">
            Asesoría técnica
          </span>
          <h2 className="text-2xl md:text-3xl font-medium text-zinc-900 dark:text-white">
            {title}
          </h2>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl overflow-hidden bg-[#FAF9F7]/50 dark:bg-zinc-900/30">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white/70 dark:hover:bg-zinc-900/60 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium text-zinc-900 dark:text-white">
                    {item.question}
                  </span>
                  <FiChevronDown
                    className={`w-4 h-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#4A3728] dark:text-[#D4B896]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Category } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/**
 * Bento tile — full-bleed photo with the label overlaid on a dark scrim at the
 * bottom (blurb reveals on hover, desktop). The grid cell sets the size; the
 * image fills it via object-cover. Тап раскрывает карточку направления
 * (CategoryDetail) — на телефоне ховера нет, и описание иначе недоступно;
 * заказ оформляется уже оттуда.
 */
export function CategoryCard({
  category,
  className,
  onOpen,
  reduce,
}: {
  category: Category;
  className?: string;
  onOpen: (c: Category) => void;
  reduce: boolean | null;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(category)}
      aria-haspopup="dialog"
      aria-label={`${category.title} — подробнее`}
      layoutId={reduce ? undefined : `cat-${category.slug}`}
      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border border-line bg-bg-elev text-left transition-transform duration-200 ease-out active:scale-[0.99]",
        className,
      )}
    >
      <Image
        src={category.image}
        alt={category.title}
        fill
        sizes={
          category.wide
            ? "(min-width: 1400px) 1320px, 100vw"
            : category.wideOnMobile
              ? "(min-width: 1400px) 430px, (min-width: 1024px) 33vw, 100vw"
              : "(min-width: 1400px) 430px, (min-width: 1024px) 33vw, 50vw"
        }
        className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
      />

      {/* Legibility scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90" />

      {/* Overlaid caption */}
      <div className="absolute inset-x-0 bottom-0 p-2.5 min-[420px]:p-3.5 md:p-5">
        <div className="flex items-center justify-between gap-1 sm:gap-2">
          <h3 className="font-display text-xs leading-tight text-balance text-[#f6f1e8] min-[360px]:text-sm min-[420px]:text-base sm:text-xl md:text-2xl">
            {category.title}
          </h3>
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#f6f1e8] transition-colors duration-200 group-hover:border-rose group-hover:bg-rose group-hover:text-white min-[360px]:size-6 min-[420px]:size-7 md:size-9">
            <ArrowUpRight size={14} weight="bold" />
          </span>
        </div>
        <div className="hidden grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-200 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 md:grid">
          <p className="max-w-xs overflow-hidden text-sm leading-snug text-[#f6f1e8]/90">
            <span className="block pt-2">{category.blurb}</span>
          </p>
        </div>
      </div>
    </motion.button>
  );
}

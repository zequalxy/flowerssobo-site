"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { categories, type Category } from "@/lib/catalog";
import { CategoryCard } from "@/components/CategoryCard";
import { CategoryDetail } from "@/components/CategoryDetail";
import { Reveal } from "@/components/ui/Reveal";

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

// Горизонтальные фотографии задают высоту рядов: 5/9 ширины в первых двух
// и 7/9 в третьем. Вертикальные занимают два соседних ряда вместе с зазором.
const layout: Record<string, string> = {
  mono: "aspect-[9/5]",
  custom: "row-span-2 self-stretch",
  interior: "aspect-[9/5]",
  wreath: "aspect-[9/5]",
  vases: "row-span-2 self-stretch lg:col-start-3 lg:row-start-2",
  bulbs: "aspect-[9/7]",
  jute: "col-span-2 aspect-[9/7] lg:col-span-1",
  business: "col-span-full aspect-[2/1] lg:aspect-[11/2]",
};

export function Categories() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<Category | null>(null);

  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="catalog" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Каталог</p>
              <h2 className="mt-4 max-w-xl text-balance text-4xl tracking-tight md:text-5xl">
                Букет под каждый повод и настроение
              </h2>
            </div>
            <p className="max-w-sm text-pretty leading-relaxed text-muted">
              Выберите направление — соберём букет с нуля из свежих цветов,
              учтём повод и ваши пожелания.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
            {categories.map((c) => (
              <CategoryCard
                key={c.slug}
                category={c}
                className={layout[c.slug]}
                onOpen={setSelected}
                reduce={reduce}
              />
            ))}
          </div>
        </Reveal>
      </div>

      {/* Подложка гаснет отдельно, чтобы карточка успела сморфиться обратно */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            key="category-backdrop"
            onClick={close}
            className="fixed inset-0 z-[75] bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {selected ? (
          <CategoryDetail
            key={selected.slug}
            category={selected}
            onClose={close}
            reduce={reduce}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { type Product, formatPrice, stemTotal } from "@/lib/products";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Expanded product card. Mounted only while a product is selected; the morph
 * in/out is driven by the shared `layoutId` with ProductCard (the backdrop is
 * rendered/animated by Showcase). On mobile it reads as a bottom sheet, on
 * desktop as a centered card. CTA pre-fills the order form via the
 * `flowerssobo:prefill` event and scrolls to it.
 */
export function ProductDetail({
  product,
  onClose,
  reduce,
}: {
  product: Product;
  onClose: () => void;
  reduce: boolean | null;
}) {
  const stems = product.stems;
  // Стартуем с количества на фото, чтобы цена совпадала с тем, что видишь.
  const [qty, setQty] = useState(
    stems ? (stems.photoCount ?? stems.options[0]) : 0,
  );
  const total = stems ? stemTotal(stems, qty) : product.price;
  const price = (product.priceFrom ? "от " : "") + formatPrice(total);
  const closeButton = useRef<HTMLButtonElement>(null);
  const orderButton = useRef<HTMLButtonElement>(null);
  const ordering = useRef(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    const trigger = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const first = closeButton.current;
      const last = orderButton.current;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      if (!ordering.current && trigger instanceof HTMLElement) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  function order() {
    ordering.current = true;
    window.dispatchEvent(
      new CustomEvent("flowerssobo:prefill", {
        detail: {
          category: product.formCategory,
          comment: `Из витрины: «${product.name}»${stems ? `, ${qty} шт.` : ""} (${price})`,
        },
      }),
    );
    onClose();
    const form = document.getElementById("order");
    form?.focus({ preventScroll: true });
    form?.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-6">
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`detail-${product.slug}`}
        layoutId={reduce ? undefined : `card-${product.slug}`}
        initial={reduce ? { opacity: 0, y: 16 } : false}
        animate={reduce ? { opacity: 1, y: 0 } : undefined}
        transition={
          reduce
            ? { duration: 0.25, ease: EASE }
            : { type: "spring", bounce: 0.18, duration: 0.5 }
        }
        className="pointer-events-auto flex max-h-[92dvh] w-full flex-col overflow-x-hidden overflow-y-auto rounded-t-[1.75rem] border border-line bg-bg-elev shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.8)] md:max-h-[88dvh] md:w-[min(94vw,430px)] md:rounded-[1.75rem] md:shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)]"
      >
        {/* Нулевой по высоте липкий слой: крестик не уезжает при прокрутке */}
        <div className="sticky top-0 z-20 h-0">
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-white/15 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/55 active:scale-95"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* Сохраняем тот же кадр 4:5, что и на плитке. */}
        <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 430px"
            className="object-cover"
          />
        </div>

        {/* Content — fades up after the morph settles */}
        <motion.div
          className="flex shrink-0 flex-col p-6"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 0.16, duration: 0.4, ease: EASE }}
        >
          <div className="flex items-start justify-between gap-3">
            <h3
              id={`detail-${product.slug}`}
              className="font-display text-xl leading-tight tracking-tight text-ink min-[375px]:text-2xl"
            >
              {product.name}
            </h3>
            <span
              aria-live="polite"
              aria-atomic="true"
              className="shrink-0 rounded-full bg-rose/15 px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-rose-deep tabular-nums"
            >
              {price}
            </span>
          </div>

          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
            {product.description}
          </p>

          {stems ? (
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Количество
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {stems.options.map((n) => {
                  const active = n === qty;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setQty(n)}
                      aria-label={`${n} шт.`}
                      aria-pressed={active}
                      className={cn(
                        "min-h-11 min-w-12 rounded-full border px-3.5 py-2 text-sm font-medium tabular-nums",
                        active
                          ? "border-rose/50 bg-rose/15 text-ink"
                          : "border-line text-muted hover:text-ink",
                      )}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
              {typeof stems.perStem !== "number" && (
                <p className="mt-2.5 text-sm text-muted">
                  {formatPrice(stems.perStem[qty])} за луковицу
                </p>
              )}
              {stems.photoCount ? (
                <p className="mt-2.5 text-xs text-muted">
                  На фото — {stems.photoCount} шт.
                </p>
              ) : null}
            </div>
          ) : null}

          {product.flowers.length > 0 ? (
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                Состав
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.flowers.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink/85"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {/* Кнопка прилипает к низу карточки: фото 4:5 крупное, и без этого
              на телефоне заказ уезжал бы за край экрана */}
          <div className="sticky bottom-0 -mx-6 -mb-6 mt-7 border-t border-line bg-bg-elev px-6 pb-6 pt-4">
            <button
              ref={orderButton}
              type="button"
              onClick={order}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-rose px-6 py-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-rose-deep active:scale-[0.99]"
            >
              {product.orderLabel ?? "Заказать этот букет"}
              <ArrowRight size={18} weight="bold" />
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-faint">
              {product.orderLabel
                ? "Флорист подтвердит наличие и уточнит детали заказа"
                : "Флорист подтвердит наличие и соберёт под ваш повод"}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

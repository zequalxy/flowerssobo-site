"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { type Product, formatPrice } from "@/lib/products";

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Showcase tile — clean card with the photo on top and the name/price on a
 * white footer below (readable at any size, esp. mobile). Shares `layoutId`
 * with ProductDetail so a tap morphs the tile into the open card. Поштучные
 * позиции показывают цену «от …» (минимальный вариант количества).
 */
export function ProductCard({
  product,
  onOpen,
  reduce,
}: {
  product: Product;
  onOpen: (p: Product) => void;
  reduce: boolean | null;
}) {
  const showFrom = product.stems || product.priceFrom;

  return (
    <motion.button
      id={`product-${product.slug}`}
      type="button"
      onClick={() => onOpen(product)}
      aria-haspopup="dialog"
      aria-label={`${product.name} — ${showFrom ? "от " : ""}${formatPrice(product.price)}`}
      layout={!reduce}
      layoutId={reduce ? undefined : `card-${product.slug}`}
      initial={reduce ? false : { opacity: 0, scale: 0.94 }}
      animate={reduce ? {} : { opacity: 1, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
      transition={{
        layout: { type: "spring", bounce: 0.2, duration: 0.5 },
        duration: 0.3,
        ease: EASE,
      }}
      whileTap={{ scale: 0.98 }}
      className="group flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-line bg-bg-elev text-left transition-shadow duration-300 hover:shadow-card"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1400px) 318px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
          style={{ objectPosition: product.imagePosition ?? "50% 50%" }}
        />
        <div className="absolute inset-x-1.5 top-1.5 flex flex-wrap items-start justify-between gap-1 text-[10px] sm:inset-x-3 sm:top-3 sm:text-[11px]">
          <span className="shrink-0 rounded-full bg-bg/85 px-1.5 py-1 font-medium text-ink backdrop-blur-sm sm:px-2.5">
            {product.formCategory}
          </span>
          {product.isNew && (
            <span className="shrink-0 rounded-full bg-rose px-1.5 py-1 font-semibold text-white sm:px-2.5">
              Новое
            </span>
          )}
        </div>
      </div>

      <div className="flex w-full flex-1 flex-col gap-3 p-2.5 min-[360px]:p-3 md:p-4">
        <h3 className="font-display text-sm font-semibold leading-tight tracking-tight text-balance text-ink md:text-base">
          {product.name}
        </h3>
        <div className="mt-auto flex items-center justify-between gap-1">
          <span className="text-[13px] font-semibold whitespace-nowrap tabular-nums text-ink min-[360px]:text-sm md:text-base">
            {showFrom && <span className="font-normal text-muted">от </span>}
            {formatPrice(product.price)}
          </span>
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 group-hover:border-rose group-hover:bg-rose group-hover:text-white min-[360px]:size-8">
            <ArrowUpRight size={15} weight="bold" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

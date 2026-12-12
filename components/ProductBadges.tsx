import type { Product } from "@/lib/products";

export function ProductBadges({
  product,
  inDialog = false,
}: {
  product: Product;
  inDialog?: boolean;
}) {
  return (
    <div
      className={
        inDialog
          ? "absolute inset-x-4 top-4 flex items-start justify-between gap-2 text-xs"
          : "absolute inset-x-1.5 top-1.5 flex items-start justify-between gap-1 text-[10px] sm:inset-x-3 sm:top-3 sm:text-[11px]"
      }
    >
      <span className="rounded-full bg-bg/85 px-1.5 py-1 text-center font-medium leading-tight text-ink backdrop-blur-sm sm:px-2.5">
        {product.formCategory}
      </span>
      {product.isSeasonal && (
        <span className="shrink-0 rounded-full bg-rose px-1.5 py-1 font-semibold leading-tight text-white sm:px-2.5">
          Сезон
        </span>
      )}
    </div>
  );
}

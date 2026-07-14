import Image from "next/image";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  categoryLabel: string;
  eager?: boolean;
}

export function ProductCard({
  product,
  categoryLabel,
  eager = false,
}: ProductCardProps) {
  return (
    <article className="min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-[4px] border border-[var(--gr-100)] bg-white">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1239px) 30vw, 18vw"
          loading={eager ? "eager" : "lazy"}
          className="object-contain p-4 sm:p-5"
        />
      </div>
      <div className="pt-5">
        <p className="text-[length:var(--font-2xs)] font-semibold text-[var(--or-500)]">
          {categoryLabel}
        </p>
        <h3 className="mt-1.5 min-h-[3em] text-[length:var(--font-md)] font-bold leading-[1.5] text-[var(--gr-900)]">
          {product.name}
        </h3>
      </div>
    </article>
  );
}

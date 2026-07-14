"use client";

import { useMemo, useState } from "react";
import { productCategories, products } from "@/data/products";
import type { ProductCategoryId } from "@/types/product";
import { ProductCard } from "./ProductCard";

type SelectedCategory = "all" | ProductCategoryId;

const activeProducts = products.filter((product) => product.status === "active");

const availableCategories = productCategories.filter((category) =>
  activeProducts.some((product) => product.category === category.id),
);

const categoryLabels = Object.fromEntries(
  productCategories.map((category) => [category.id, category.label]),
) as Record<ProductCategoryId, string>;

export function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] =
    useState<SelectedCategory>("all");

  const visibleProducts = useMemo(
    () =>
      selectedCategory === "all"
        ? activeProducts
        : activeProducts.filter(
            (product) => product.category === selectedCategory,
          ),
    [selectedCategory],
  );

  const tabs = [
    { id: "all" as const, label: "全部", count: activeProducts.length },
    ...availableCategories.map((category) => ({
      ...category,
      count: activeProducts.filter(
        (product) => product.category === category.id,
      ).length,
    })),
  ];

  return (
    <div className="min-w-0">
      <div
        className="flex gap-7 overflow-x-auto border-b border-[var(--gr-100)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:gap-x-8 lg:gap-y-0"
        role="tablist"
        aria-label="产品分类"
      >
        {tabs.map((tab) => {
          const isSelected = selectedCategory === tab.id;

          return (
            <button
              key={tab.id}
              id={`product-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="product-catalog-panel"
              onClick={() => setSelectedCategory(tab.id)}
              className={`relative shrink-0 border-b-2 pb-4 pt-1 text-left text-[length:var(--font-sm)] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--nv-500)] focus-visible:ring-offset-4 ${
                isSelected
                  ? "border-[var(--or-500)] text-[var(--gr-900)]"
                  : "border-transparent text-[var(--gr-500)] hover:text-[var(--gr-900)]"
              }`}
            >
              {tab.label}
              <span
                className="ml-1.5 align-top text-[length:var(--font-2xs)] font-medium text-[var(--gr-300)]"
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        当前显示 {visibleProducts.length} 款产品
      </p>

      <div
        id="product-catalog-panel"
        role="tabpanel"
        aria-labelledby={`product-tab-${selectedCategory}`}
        className="mt-10 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 md:grid-cols-3"
      >
        {visibleProducts.map((product, index) => (
          <ProductCard
            key={product.slug}
            product={product}
            categoryLabel={categoryLabels[product.category]}
            eager={index === 0}
          />
        ))}
      </div>
    </div>
  );
}

export const productCategoryIds = [
  "panels",
  "lighting",
  "gateways",
  "locks",
  "door-signs",
  "voice",
  "curtains",
  "delivery",
  "self-service",
] as const;

export type ProductCategoryId = (typeof productCategoryIds)[number];

export type ProductStatus = "active" | "confirm";

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategoryId;
  image: string;
  status: ProductStatus;
}

import type { NavItem } from "@/types/site";

/** Main nav — visible across desktop header, all direct links (no submenus). */
export const mainNav: NavItem[] = [
  { label: "关于米林客", href: "/about" },
  { label: "解决方案", href: "/solutions" },
  { label: "产品与生态", href: "/products" },
  { label: "品牌矩阵", href: "/brands" },
  { label: "成功案例", href: "/cases" },
  { label: "新闻资讯", href: "/news" },
];

/** Top utility row — absolutely positioned above the main nav on desktop. */
export const topLinks = [
  { label: "服务与支持", href: "/service", external: false },
  { label: "合作与生态", href: "/partnership", external: false },
];

/** Right-side utility — sits next to the language selector. */
export const outLinks = [{ label: "联系我们", href: "/contact", external: false }];

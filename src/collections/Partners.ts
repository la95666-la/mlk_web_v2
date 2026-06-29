import type { CollectionConfig } from "payload";

export const Partners: CollectionConfig = {
  slug: "partners",
  labels: {
    singular: "战略伙伴",
    plural: "战略合作伙伴",
  },
  admin: {
    useAsTitle: "brand",
    defaultColumns: ["brand", "category", "order", "status"],
    description: "米林客 × 头部品牌联合方案",
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "brand",
      label: "品牌名",
      type: "text",
      required: true,
    },
    {
      name: "english",
      label: "英文名 / 副标",
      type: "text",
    },
    {
      name: "category",
      label: "合作品类",
      type: "select",
      required: true,
      options: [
        { label: "酒店电视", value: "tv" },
        { label: "酒店 PMS", value: "pms" },
        { label: "酒店卫浴", value: "bath" },
        { label: "酒店床垫", value: "bed" },
        { label: "酒店布草", value: "linen" },
        { label: "酒店厨电", value: "kitchen" },
        { label: "其它", value: "other" },
      ],
    },
    {
      name: "description",
      label: "联合方案说明",
      type: "textarea",
      required: true,
    },
    {
      name: "accentColor",
      label: "品牌色 (hex)",
      type: "text",
      defaultValue: "#3e74ff",
      admin: { description: "卡片上的品牌主色，如 #c8102e" },
    },
    {
      name: "order",
      label: "排序",
      type: "number",
      defaultValue: 0,
    },
    {
      name: "status",
      label: "状态",
      type: "select",
      defaultValue: "published",
      options: [
        { label: "草稿", value: "draft" },
        { label: "已发布", value: "published" },
        { label: "已下架", value: "archived" },
      ],
    },
  ],
};

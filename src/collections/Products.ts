import type { CollectionConfig } from "payload";

export const Products: CollectionConfig = {
  slug: "products",
  labels: {
    singular: "产品",
    plural: "自研产品",
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "category", "order", "status"],
    description: "米林客自研客控硬件产品",
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "name",
      label: "产品名称",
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
      label: "产品分类",
      type: "select",
      required: true,
      options: [
        { label: "智能客控系统", value: "room-control" },
        { label: "智能门锁", value: "smart-lock" },
        { label: "智能门牌 / 房号牌", value: "door-sign" },
        { label: "智能照明", value: "lighting" },
        { label: "智能窗帘 / 环境控制", value: "curtain" },
        { label: "智能语音中控", value: "voice" },
      ],
    },
    {
      name: "tagline",
      label: "一句话卖点",
      type: "text",
    },
    {
      name: "highlights",
      label: "核心要点",
      type: "array",
      labels: { singular: "要点", plural: "要点列表" },
      fields: [{ name: "text", label: "要点", type: "text", required: true }],
    },
    {
      name: "description",
      label: "详细介绍",
      type: "richText",
    },
    {
      name: "order",
      label: "排序",
      type: "number",
      defaultValue: 0,
      admin: { description: "数字越小越靠前" },
    },
    {
      name: "status",
      label: "状态",
      type: "select",
      defaultValue: "draft",
      options: [
        { label: "草稿", value: "draft" },
        { label: "已发布", value: "published" },
        { label: "已下架", value: "archived" },
      ],
    },
  ],
};

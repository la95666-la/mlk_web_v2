import type { CollectionConfig } from "payload";

export const Cases: CollectionConfig = {
  slug: "cases",
  labels: {
    singular: "案例",
    plural: "成功案例",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "type", "region", "publishedAt", "status"],
    description: "酒店项目落地案例库",
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "title",
      label: "案例标题",
      type: "text",
      required: true,
    },
    {
      name: "type",
      label: "案例类型",
      type: "select",
      required: true,
      options: [
        { label: "头部连锁", value: "chain-flagship" },
        { label: "中高端商务", value: "business" },
        { label: "文旅 / 度假", value: "resort" },
        { label: "精品民宿", value: "boutique" },
        { label: "连锁酒店集团", value: "chain" },
        { label: "地产配套酒店", value: "real-estate" },
      ],
    },
    {
      name: "region",
      label: "区域",
      type: "text",
    },
    {
      name: "badge",
      label: "案例标签",
      type: "text",
      admin: { description: "卡片左上角的小标签，如「战略合作客户」「存量改造」" },
    },
    {
      name: "publishedAt",
      label: "上线日期",
      type: "date",
      admin: {
        date: { pickerAppearance: "dayOnly", displayFormat: "yyyy-MM-dd" },
      },
    },
    {
      name: "summary",
      label: "案例描述",
      type: "textarea",
      required: true,
    },
    {
      name: "details",
      label: "详细内容",
      type: "richText",
    },
    {
      name: "gradient",
      label: "封面渐变色（CSS）",
      type: "text",
      defaultValue: "linear-gradient(135deg,#0b1b3d 0%,#3e74ff 100%)",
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

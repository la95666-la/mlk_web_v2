import type { CollectionConfig } from "payload";

export const News: CollectionConfig = {
  slug: "news",
  labels: {
    singular: "新闻",
    plural: "新闻资讯",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "publishedAt", "status"],
    description: "公司动态 / 行业洞察 / 展会活动 / 政策解读",
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "title",
      label: "标题",
      type: "text",
      required: true,
    },
    {
      name: "category",
      label: "分类",
      type: "select",
      required: true,
      defaultValue: "company",
      options: [
        { label: "公司动态", value: "company" },
        { label: "行业洞察", value: "industry" },
        { label: "展会活动", value: "events" },
        { label: "政策解读", value: "policy" },
      ],
    },
    {
      name: "publishedAt",
      label: "发布日期",
      type: "date",
      required: true,
      admin: {
        date: { pickerAppearance: "dayOnly", displayFormat: "yyyy-MM-dd" },
      },
    },
    {
      name: "excerpt",
      label: "摘要",
      type: "textarea",
      maxLength: 240,
    },
    {
      name: "body",
      label: "正文",
      type: "richText",
    },
    {
      name: "featured",
      label: "推荐位（首条头条）",
      type: "checkbox",
      defaultValue: false,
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

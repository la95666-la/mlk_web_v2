import type { CollectionConfig } from "payload";

export const Inquiries: CollectionConfig = {
  slug: "inquiries",
  labels: {
    singular: "咨询",
    plural: "客户咨询",
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "company", "type", "status", "createdAt"],
    description: "/contact 表单提交记录 + 跟进状态",
  },
  access: {
    // Public form posts; only admins read/update
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "name",
      label: "姓名",
      type: "text",
      required: true,
    },
    {
      name: "phone",
      label: "联系电话",
      type: "text",
      required: true,
    },
    {
      name: "email",
      label: "邮箱",
      type: "email",
    },
    {
      name: "company",
      label: "酒店 / 公司名称",
      type: "text",
    },
    {
      name: "type",
      label: "需求类型",
      type: "select",
      required: true,
      options: [
        { label: "酒店业主咨询", value: "owner" },
        { label: "渠道招商加盟", value: "channel" },
        { label: "工程商 / 设计师合作", value: "engineering" },
        { label: "战略合作伙伴洽谈", value: "strategic" },
        { label: "媒体合作", value: "media" },
        { label: "加入我们", value: "career" },
        { label: "其它", value: "other" },
      ],
    },
    {
      name: "message",
      label: "详细需求",
      type: "textarea",
    },
    {
      name: "status",
      label: "跟进状态",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "未联系", value: "new" },
        { label: "联系中", value: "contacting" },
        { label: "已处理", value: "handled" },
        { label: "已转交", value: "transferred" },
        { label: "无效", value: "invalid" },
      ],
    },
    {
      name: "notes",
      label: "内部备注",
      type: "textarea",
      admin: {
        description: "仅米林客团队可见，客户看不到。",
      },
    },
  ],
  timestamps: true,
};

import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  labels: {
    singular: "用户",
    plural: "管理员用户",
  },
  auth: true,
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "name", "role"],
  },
  fields: [
    {
      name: "name",
      label: "姓名",
      type: "text",
    },
    {
      name: "role",
      label: "角色",
      type: "select",
      defaultValue: "editor",
      options: [
        { label: "超级管理员", value: "admin" },
        { label: "编辑", value: "editor" },
      ],
    },
  ],
};

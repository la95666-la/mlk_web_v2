import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";

import { Users } from "./collections/Users";
import { News } from "./collections/News";
import { Inquiries } from "./collections/Inquiries";
import { Cases } from "./collections/Cases";
import { Products } from "./collections/Products";
import { Partners } from "./collections/Partners";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: " · 米林客后台管理",
    },
  },
  collections: [Users, News, Cases, Products, Partners, Inquiries],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "millink-dev-secret-change-in-production",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || `file:${path.resolve(dirname, "../millink.db")}`,
    },
  }),
});

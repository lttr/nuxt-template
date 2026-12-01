// Optional SQLite + Drizzle layer. Remove the whole `layers/db` folder (plus the
// drizzle deps and db:* scripts in package.json) if the app needs no persistence.
import { z } from "zod"

export default defineNuxtConfig({
  runtimeConfig: {
    // A schema is checked when the server starts. Override with NUXT_DB_URL.
    // Each worktree gets its own copy of .data/.
    dbUrl: z.string().default("file:.data/db.sqlite"),
  },
  typescript: {
    nodeTsConfig: { include: ["../layers/db/drizzle.config.ts"] },
  },
})

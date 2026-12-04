import { z } from "zod"

export const contactSchema = z.object({
  email: z.email(),
  message: z.string().trim().min(10, "Write at least 10 characters"),
})

export type Contact = z.infer<typeof contactSchema>

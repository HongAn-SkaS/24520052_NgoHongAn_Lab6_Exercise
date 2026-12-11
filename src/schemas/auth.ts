import { z } from 'zod'

export const credentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(8, 'Password must contain at least 8 characters'),
})

export const registrationSchema = credentialsSchema.extend({
  username: z.string().trim().min(3).max(30),
})

export type Credentials = z.infer<typeof credentialsSchema>
export type RegistrationPayload = z.infer<typeof registrationSchema>
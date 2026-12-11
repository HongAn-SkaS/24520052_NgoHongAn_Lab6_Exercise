import { initializeApp, getApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { z } from 'zod'

const firebaseConfigSchema = z.object({
  apiKey: z.string().min(1),
  authDomain: z.string().min(1),
  projectId: z.string().min(1),
  appId: z.string().min(1),
})

const configResult = firebaseConfigSchema.safeParse({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
})

if (!configResult.success) {
  throw new Error(
    'Invalid Firebase configuration. Check your VITE_FIREBASE_* environment variables.',
  )
}

const app = getApps().length > 0
  ? getApp()
  : initializeApp(configResult.data)

export const auth = getAuth(app)

import { useId, useRef, useState, type FormEvent } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth'

import { auth } from '../lib/firebase'
import {
  credentialsSchema,
  registrationSchema,
} from '../schemas/auth'

type AuthMode = 'login' | 'register'

export function AuthDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const [mode, setMode] = useState<AuthMode>('login')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const emailId = useId()
  const passwordId = useId()
  const usernameId = useId()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    const email = String(formData.get('email') ?? '')
    const password = String(formData.get('password') ?? '')
    const username = String(formData.get('username') ?? '')

    setError(null)

    if (mode === 'register') {
      const parsed = registrationSchema.safeParse({
        email,
        password,
        username,
      })

      if (!parsed.success) {
        setError(
          parsed.error.issues[0]?.message ?? 'Invalid form data',
        )
        return
      }

      setSubmitting(true)

      try {
        const result = await createUserWithEmailAndPassword(
          auth,
          parsed.data.email,
          parsed.data.password,
        )

        await updateProfile(result.user, {
          displayName: parsed.data.username,
        })

        dialogRef.current?.close()
        form.reset()
      } catch {
        setError(
          'Registration failed. Please check your details and try again.',
        )
      } finally {
        setSubmitting(false)
      }

      return
    }

    const parsed = credentialsSchema.safeParse({
      email,
      password,
    })

    if (!parsed.success) {
      setError(
        parsed.error.issues[0]?.message ?? 'Invalid form data',
      )
      return
    }

    setSubmitting(true)

    try {
      await signInWithEmailAndPassword(
        auth,
        parsed.data.email,
        parsed.data.password,
      )

      dialogRef.current?.close()
      form.reset()
    } catch {
      setError(
        'Sign in failed. Please check your email and password.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  function toggleMode() {
    setMode((current) =>
      current === 'login' ? 'register' : 'login',
    )
    setError(null)
  }

  return (
    <section aria-labelledby="auth-heading">
      <h2 id="auth-heading">Account</h2>

      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
      >
        Sign in / Register
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="auth-dialog-title"
        onClose={() => setError(null)}
      >
        <header>
          <h3 id="auth-dialog-title">
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </h3>
        </header>

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <section>
              <label htmlFor={usernameId}>Username</label>
              <input
                id={usernameId}
                name="username"
                type="text"
                autoComplete="username"
                required
                minLength={3}
                maxLength={30}
              />
            </section>
          )}

          <section>
            <label htmlFor={emailId}>Email</label>
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </section>

          <section>
            <label htmlFor={passwordId}>Password</label>
            <input
              id={passwordId}
              name="password"
              type="password"
              autoComplete={
                mode === 'login'
                  ? 'current-password'
                  : 'new-password'
              }
              minLength={8}
              required
            />
          </section>

          {error && (
            <p role="alert">{error}</p>
          )}

          <button type="submit" disabled={submitting}>
            {submitting
              ? 'Please wait...'
              : mode === 'login'
                ? 'Sign in'
                : 'Register'}
          </button>

          <button
            type="button"
            onClick={toggleMode}
            disabled={submitting}
          >
            {mode === 'login'
              ? 'Create an account'
              : 'Already have an account? Sign in'}
          </button>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            disabled={submitting}
          >
            Close
          </button>
        </form>
      </dialog>
    </section>
  )
}

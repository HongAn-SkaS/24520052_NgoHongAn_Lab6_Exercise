
import { signOut } from 'firebase/auth'

import { auth } from './lib/firebase'
import { useAuth } from './hooks/useAuth'
import { AuthDialog } from './components/AuthDialog'
import { SocialFeed } from './components/SocialFeed'
import './App.css'

function App() {
  const { user, loading, error } = useAuth()

  if (loading) {
    return (
      <main>
        <p>Loading authentication...</p>
      </main>
    )
  }

  return (
    <main>
      {error && <p role="alert">{error.message}</p>}

      {user ? (
        <>
          <header>
            <h1>Welcome, {user.displayName ?? user.email}</h1>

            <button
              type="button"
              onClick={() => void signOut(auth)}
            >
              Sign out
            </button>
          </header>

          <SocialFeed />
        </>
      ) : (
        <AuthDialog />
      )}
    </main>
  )
}

export default App

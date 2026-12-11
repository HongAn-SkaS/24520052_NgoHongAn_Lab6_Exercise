import { signOut } from 'firebase/auth'
import { auth } from './lib/firebase'
import { useAuth } from './hooks/useAuth'
import { AuthDialog } from './components/AuthDialog'
import './App.css'

function App() {
  const { user, loading, error } = useAuth()

  if (loading) {
    return <main><p>Loading authentication...</p></main>
  }

  return (
    <main>
      <header>
        <h1>Lab 6 – Authentication</h1>
      </header>

      {error && <p role="alert">{error.message}</p>}

      {user ? (
        <section aria-labelledby="profile-heading">
          <h2 id="profile-heading">Welcome</h2>
          <p>{user.displayName ?? user.email}</p>
          <button type="button" onClick={() => void signOut(auth)}>
            Sign out
          </button>
        </section>
      ) : (
        <AuthDialog />
      )}
    </main>
  )
}

export default App
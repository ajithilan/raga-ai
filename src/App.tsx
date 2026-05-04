import { onAuthStateChanged } from 'firebase/auth'
import { useEffect } from 'react'
import { AppRouter } from './app/router'
import { useAuthStore } from './app/store'
import { auth } from './services/firebase'

export default function App() {
  
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      useAuthStore.setState({ user, authHydrated: true })
    })
    return unsub
  }, [])

  return <AppRouter />
}

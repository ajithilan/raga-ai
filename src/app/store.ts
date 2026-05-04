import { FirebaseError } from 'firebase/app'
import {
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth'
import { create } from 'zustand'
import { auth } from '../services/firebase'
import { tryShowPostLoginNotification } from '../services/notifications'

function mapAuthError(e: unknown): string {
  if (e instanceof FirebaseError) {
    switch (e.code) {
      case 'auth/invalid-credential':
      case 'auth/invalid-email':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
      case 'auth/user-disabled':
        return 'Invalid email or password.'
      case 'auth/too-many-requests':
        return 'Too many attempts. Try again later.'
      case 'auth/network-request-failed':
        return 'Network error. Check your connection.'
      default:
        return e.message
    }
  }
  return e instanceof Error ? e.message : 'Sign in failed.'
}

type ViewMode = 'grid' | 'list'

export type Patient = {
  id: string
  name: string
  dateOfBirth: string
  status: string
}

type AuthState = {
  user: User | null
  authHydrated: boolean
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  authHydrated: false,
  loading: false,
  error: null,
  async login(email, password) {
    set({ loading: true, error: null })
    try {
      const cred = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      )
      set({ user: cred.user, loading: false })
      void tryShowPostLoginNotification(cred.user.email ?? undefined)
    } catch (e) {
      set({ error: mapAuthError(e), loading: false })
      throw e
    }
  },
  async logout() {
    set({ loading: true, error: null })
    try {
      await signOut(auth)
      set({ user: null, loading: false })
    } catch (e) {
      set({ error: mapAuthError(e), loading: false })
      throw e
    }
  },
}))

const mockPatients: Patient[] = [
  {
    id: 'P-10021',
    name: 'Alex Morgan',
    dateOfBirth: '1988-04-12',
    status: 'Active',
  },
  {
    id: 'P-10022',
    name: 'Sam Rivera',
    dateOfBirth: '1995-11-03',
    status: 'Follow-up',
  },
  {
    id: 'P-10023',
    name: 'Jordan Lee',
    dateOfBirth: '1979-07-21',
    status: 'Active',
  },
  {
    id: 'P-10024',
    name: 'Riley Chen',
    dateOfBirth: '2001-02-18',
    status: 'New',
  },
  {
    id: 'P-10025',
    name: 'Taylor Brooks',
    dateOfBirth: '1966-09-30',
    status: 'Active',
  },
  {
    id: 'P-10026',
    name: 'Casey Nguyen',
    dateOfBirth: '1992-12-05',
    status: 'Follow-up',
  },
  {
    id: 'P-10027',
    name: 'Morgan Patel',
    dateOfBirth: '1984-06-14',
    status: 'Inactive',
  },
  {
    id: 'P-10028',
    name: 'Jamie Ortiz',
    dateOfBirth: '1973-01-22',
    status: 'Active',
  },
]

type PatientState = {
  patients: Patient[]
  fetchPatients: () => Promise<void>
}

export const usePatientStore = create<PatientState>((set) => ({
  patients: [],
  async fetchPatients() {
    await new Promise((r) => setTimeout(r, 200))
    set({ patients: mockPatients })
  },
}))

type UiState = {
  viewMode: ViewMode
  setViewMode: (mode: ViewMode) => void
}

export const useUiStore = create<UiState>((set) => ({
  viewMode: 'grid',
  setViewMode: (mode) => set({ viewMode: mode }),
}))

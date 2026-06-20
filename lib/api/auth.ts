import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  type User as FirebaseUser,
} from 'firebase/auth'
import { auth } from '@/lib/firebase'

const googleProvider = new GoogleAuthProvider()
googleProvider.addScope('email')
googleProvider.addScope('profile')
import type { User, Workspace } from '@/types'
import { mockWorkspace } from '@/lib/mock/users'

function toAppUser(fb: FirebaseUser): User {
  return {
    id: fb.uid,
    name: fb.displayName ?? fb.email?.split('@')[0] ?? 'User',
    email: fb.email ?? '',
    avatar: fb.photoURL ?? `https://api.dicebear.com/7.x/avataaars/svg?seed=${fb.uid}`,
    role: 'owner',
    workspaceId: 'ws_1',
    online: true,
    createdAt: fb.metadata.creationTime ?? new Date().toISOString(),
  }
}

export async function login(email: string, password: string): Promise<{ user: User; workspace: Workspace }> {
  const result = await signInWithEmailAndPassword(auth, email, password)
  return { user: toAppUser(result.user), workspace: mockWorkspace }
}

export async function signup(data: { name: string; email: string; password: string }): Promise<{ user: User; workspace: Workspace }> {
  const result = await createUserWithEmailAndPassword(auth, data.email, data.password)
  await updateProfile(result.user, { displayName: data.name })
  return { user: { ...toAppUser(result.user), name: data.name }, workspace: mockWorkspace }
}

export async function loginWithGoogle(): Promise<{ user: User; workspace: Workspace }> {
  const result = await signInWithPopup(auth, googleProvider)
  return { user: toAppUser(result.user), workspace: mockWorkspace }
}

export async function logout(): Promise<void> {
  await firebaseSignOut(auth)
}

export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email)
}

export function getCurrentFirebaseUser() {
  return auth.currentUser
}

export function onAuthChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, (fb) => {
    callback(fb ? toAppUser(fb) : null)
  })
}

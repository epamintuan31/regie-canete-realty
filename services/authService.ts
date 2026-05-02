import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

export async function adminLogin(email: string, password: string): Promise<User> {
  if (ADMIN_EMAIL && email !== ADMIN_EMAIL) {
    throw new Error('Unauthorized: Not an admin account.');
  }
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
}

export async function adminLogout(): Promise<void> {
  await signOut(auth);
}

export function onAuthChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export function getCurrentUser(): User | null {
  return auth.currentUser;
}

export function isAdmin(user: User | null): boolean {
  if (!user) return false;
  if (ADMIN_EMAIL) return user.email === ADMIN_EMAIL;
  return true;
}

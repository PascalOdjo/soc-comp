export { useAuth, useAuthStore } from '@/features/auth/store/authStore';

/** @deprecated Zustand does not require a provider; kept for backward compatibility. */
export function AuthProvider({ children }) {
  return children;
}

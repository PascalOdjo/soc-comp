import { create } from 'zustand';
import * as mockApi from '@/shared/api/mockClient';

export const useAuthStore = create((set, get) => ({
  session: mockApi.getSession(),
  tick: 0,

  refresh: () => {
    const session = mockApi.getSession();
    set({ session: session ? { ...session } : null, tick: get().tick + 1 });
  },

  loginWithGoogleMock: (payload) => {
    const result = mockApi.loginWithGoogleMock(payload);
    if (result.session) set({ session: result.session });
    return result;
  },

  register: (payload) => {
    const result = mockApi.registerEntity(payload);
    if (result.session) set({ session: result.session });
    return result;
  },

  logout: () => {
    mockApi.logout();
    set({ session: null });
  },

  simulateVerificationApproved: () => {
    mockApi.simulateVerificationApproved();
    get().refresh();
  },

  get isVerified() {
    return get().session?.verificationStatus === 'verified';
  },
}));

export function useAuth() {
  const session = useAuthStore((s) => s.session);
  const tick = useAuthStore((s) => s.tick);
  const refresh = useAuthStore((s) => s.refresh);
  const loginWithGoogleMock = useAuthStore((s) => s.loginWithGoogleMock);
  const register = useAuthStore((s) => s.register);
  const logout = useAuthStore((s) => s.logout);
  const simulateVerificationApproved = useAuthStore((s) => s.simulateVerificationApproved);

  return {
    session,
    tick,
    refresh,
    loginWithGoogleMock,
    register,
    logout,
    simulateVerificationApproved,
    isVerified: session?.verificationStatus === 'verified',
  };
}

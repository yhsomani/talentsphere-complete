import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { apiJson, errorMessage } from './api.js';
import {
  SESSION_EVENT,
  USER_KEY,
  hasSession,
  sessionMark,
  signOut,
  signedInAccount,
  storeSession,
} from './session.js';

export interface SessionUser {
  id: string;
  email: string;
  roles: string[];
  status: string;
}

export interface SessionProfile {
  id: string;
  userId: string;
  fullName: string;
  headline?: string;
  bio?: string;
  location?: string;
  privacy: 'public' | 'connections_only' | 'recruiters_only' | 'private';
  createdAt: string;
  updatedAt: string;
}

export interface SessionMembership {
  orgId: string;
  role: string;
  organizationName?: string;
}

export interface Session {
  /** anonymous: no token. loading: token present, server not asked yet. */
  status: 'anonymous' | 'loading' | 'ready' | 'error';
  /** Why the session could not be confirmed (status 'error'), in plain words. */
  error: string | null;
  /** The account the pages are built for, null when signed out. Another one means new pages (GAP-324). */
  account: string | null;
  user: SessionUser | null;
  profile: SessionProfile | null;
  memberships: SessionMembership[];
  /** Hiring side of the product (posts jobs, reviews applicants). */
  isRecruiter: boolean;
  /** Suspended/banned: may only appeal and exercise data rights. */
  isRestricted: boolean;
  refresh: () => Promise<void>;
  signOut: () => void;
}

const RECRUITER_ROLES = ['recruiter', 'hiring_manager', 'platform_admin'];

const SessionContext = createContext<Session | null>(null);

/**
 * The client's idea of "who is signed in" comes from the API
 * (GET /api/v1/auth/session), not from whatever localStorage last held: roles
 * and account status can change server-side at any time.
 */
export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<Session['status']>(() =>
    hasSession() ? 'loading' : 'anonymous'
  );
  const [account, setAccount] = useState(signedInAccount);
  const shownAccount = useRef(account);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [profile, setProfile] = useState<SessionProfile | null>(null);
  const [memberships, setMemberships] = useState<SessionMembership[]>([]);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const mark = sessionMark();
    // Somebody else, or nobody: nothing of the last person stays, before anything is awaited.
    if (signedInAccount() !== shownAccount.current) {
      shownAccount.current = signedInAccount();
      setAccount(shownAccount.current);
      setStatus('loading');
      setUser(null);
      setProfile(null);
      setMemberships([]);
      setError(null);
    }
    if (!hasSession()) {
      setStatus('anonymous');
      return;
    }
    setStatus((current) => (current === 'ready' ? 'ready' : 'loading'));
    try {
      const data = await apiJson<{
        user: SessionUser;
        profile: SessionProfile | null;
        memberships: SessionMembership[];
      }>('/api/v1/auth/session');
      // A sign-in or sign-out since then runs its own check (GAP-325).
      if (sessionMark() !== mark) return;
      // The cookie belongs to another account than this browser noted: build its pages.
      if (data.user.id !== shownAccount.current) {
        storeSession({ ...data.user });
        return;
      }
      setUser(data.user);
      setProfile(data.profile);
      setMemberships(data.memberships ?? []);
      setError(null);
      setStatus('ready');
    } catch (err) {
      // A 401 already cleared the token and redirected (lib/api.ts); any
      // other failure leaves the session unknown rather than guessed, and
      // keeps the reason (offline, throttled, server fault) to show the user.
      if (sessionMark() !== mark) return;
      setError(errorMessage(err));
      // An account that was confirmed before stays confirmed: the check also runs
      // on reconnect, and 'error' would take away an open form with what was
      // typed in it. The API checks every request, whatever is shown here.
      setStatus((current) =>
        !hasSession() ? 'anonymous' : current === 'ready' ? 'ready' : 'error'
      );
    }
  }, []);

  useEffect(() => {
    void refresh();
    const onSessionChange = () => void refresh();
    const onStorage = (e: StorageEvent) => {
      if (e.key === USER_KEY) void refresh();
    };
    // A page that Back brings to life again missed what other tabs did.
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) void refresh();
    };
    window.addEventListener('pageshow', onPageShow);
    window.addEventListener(SESSION_EVENT, onSessionChange);
    window.addEventListener('storage', onStorage);
    // A session check that failed while offline is retried on reconnect, so
    // a dropped connection at page load does not leave the app stuck.
    window.addEventListener('online', onSessionChange);
    return () => {
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener(SESSION_EVENT, onSessionChange);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('online', onSessionChange);
    };
  }, [refresh]);

  const value = useMemo<Session>(
    () => ({
      status,
      error,
      account,
      user,
      profile,
      memberships,
      isRecruiter: Boolean(user?.roles.some((r) => RECRUITER_ROLES.includes(r))),
      isRestricted: Boolean(user && user.status !== 'active'),
      refresh,
      signOut,
    }),
    [status, error, account, user, profile, memberships, refresh]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
};

export function useSession(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error('useSession must be used inside <SessionProvider>');
  return session;
}

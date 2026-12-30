import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { apiJson } from '../lib/api.js';
import { NOTIFICATIONS_EVENT } from '../lib/notifications.js';
import { useSession } from '../lib/SessionContext.js';
import { getStoredUser } from '../lib/session.js';
import { CommandPalette } from './CommandPalette.js';
import { DurabilityNotice } from './DurabilityNotice.js';
import { RouteErrorBoundary } from './RouteErrorBoundary.js';
import { destinationsFor, isCurrent, type NavItem } from './navigation.js';
import { BellIcon, BrandMark, CloseIcon, MenuIcon, MessagesIcon, SearchIcon } from './ui/Icons.js';
import { Loading } from './ui/Feedback.js';
import { initials } from '../lib/format.js';
import { useScrollMemory } from '../hooks/useScrollMemory.js';

/**
 * Configuration, not copy: an address nobody reads is worse than none, so
 * without VITE_SUPPORT_EMAIL there is no contact link.
 */
const SUPPORT_EMAIL: string | undefined = import.meta.env.VITE_SUPPORT_EMAIL || undefined;

const useOnline = () => {
  const [online, setOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  return online;
};

/** True for a few seconds after a lost connection returns. */
const useReconnected = (online: boolean) => {
  const [reconnected, setReconnected] = useState(false);
  const wasOffline = useRef(false);
  useEffect(() => {
    if (!online) {
      wasOffline.current = true;
      setReconnected(false);
      return;
    }
    if (!wasOffline.current) return;
    wasOffline.current = false;
    setReconnected(true);
    const timer = window.setTimeout(() => setReconnected(false), 6000);
    return () => window.clearTimeout(timer);
  }, [online]);
  return reconnected;
};

/** One small read per page change, on focus, and after notifications are read. */
const useUnreadCount = (enabled: boolean, pathname: string) => {
  const [unread, setUnread] = useState(0);
  useEffect(() => {
    if (!enabled) {
      setUnread(0);
      return;
    }
    let cancelled = false;
    const refresh = () => {
      apiJson<{ unreadCount: number }>('/api/v1/notifications/summary')
        .then((res) => !cancelled && setUnread(res.unreadCount))
        // A failure keeps the last known count.
        .catch(() => undefined);
    };
    refresh();
    window.addEventListener('focus', refresh);
    window.addEventListener(NOTIFICATIONS_EVENT, refresh);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', refresh);
      window.removeEventListener(NOTIFICATIONS_EVENT, refresh);
    };
  }, [enabled, pathname]);
  return unread;
};

/**
 * After a route change: start at the top, say where we are, keep focus in the
 * page. It sits beside the page inside Suspense, so it runs once the page is
 * there and has set its title, not while its code is still on the way.
 */
const AfterNavigation: React.FC<{
  /** False until the first page is shown: arriving on the site is not a route change. */
  shown: React.RefObject<boolean>;
  announce: (title: string) => void;
}> = ({ shown, announce }) => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    if (!shown.current) {
      shown.current = true;
      return;
    }
    // Back and Forward return to where the person was: useScrollMemory in Layout.
    if (navigationType !== 'POP') window.scrollTo(0, 0);
    announce(document.title);
    const active = document.activeElement;
    if (active === document.body || active?.closest('[data-closes-on-navigate]')) {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
  }, [pathname, navigationType, shown, announce]);
  return null;
};

/**
 * The frame around every page (styles/shell.css): a bar on top, and below
 * 1024 px, signed in, a menu and a tab bar.
 */
export const Layout: React.FC = () => {
  const location = useLocation();
  const { pathname } = location;
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const session = useSession();
  const online = useOnline();
  const reconnected = useReconnected(online);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const menuButton = useRef<HTMLButtonElement>(null);
  const accountButton = useRef<HTMLButtonElement>(null);
  const accountArea = useRef<HTMLDivElement>(null);
  const pageShown = useRef(false);

  // Until the server answers, the roles saved at sign-in choose the
  // navigation, so it does not change shape on every load.
  const signedIn = session.status !== 'anonymous';
  const stored = getStoredUser();
  const roles = session.user?.roles ?? (stored?.roles as string[] | undefined) ?? [];
  const restricted = session.isRestricted;
  const { main, more, account } = destinationsFor({ signedIn, restricted, roles });
  const email = session.user?.email ?? stored?.email;
  const name = session.profile?.fullName ?? email;
  // On a wide screen Messages is a round button beside the bell, not a word in the pill.
  const messages = main.find((item) => item.path === '/messages');
  const showBell = signedIn && !restricted;
  const unread = useUnreadCount(session.status === 'ready' && !restricted, pathname);

  useEffect(() => {
    setMenuOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  useScrollMemory(location.key, navigationType === 'POP');

  // Both menus are disclosures: Escape closes and gives focus back.
  useEffect(() => {
    if (!menuOpen && !accountOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (menuOpen) menuButton.current?.focus();
      if (accountOpen) accountButton.current?.focus();
      setMenuOpen(false);
      setAccountOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!accountArea.current?.contains(e.target as Node)) setAccountOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen, accountOpen]);

  const signOut = () => {
    session.signOut();
    // Replace, so Back does not return to a page that needs the session.
    navigate('/login', { replace: true });
  };

  const current = (path: string) => (isCurrent(pathname, path) ? ('page' as const) : undefined);
  const link = (item: NavItem, testId = item.testId) => (
    <Link
      key={item.path}
      to={item.path}
      className="nav-link"
      data-testid={testId}
      aria-current={current(item.path)}
    >
      {item.label}
    </Link>
  );
  const who = (
    <div className="who">
      <strong>{session.profile?.fullName ?? 'Your account'}</strong>
      {email && <span title={email}>{email}</span>}
    </div>
  );
  const signOutButton = (
    <button type="button" className="nav-link" onClick={signOut}>
      Sign out
    </button>
  );
  const count = unread > 99 ? '99+' : unread;
  // Starts with the visible words, so voice control finds the link by what it shows (WCAG 2.5.3).
  const bellName = unread > 0 ? `Notifications ${count} unread` : 'Notifications';

  const menuToggle = (
    <button
      type="button"
      ref={menuButton}
      className="icon-btn bar__toggle bar__narrow"
      data-testid="mobile-menu-toggle"
      aria-expanded={menuOpen}
      aria-controls={menuOpen ? 'mobile-navigation' : undefined}
      aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      onClick={() => setMenuOpen((open) => !open)}
    >
      {menuOpen ? <CloseIcon /> : <MenuIcon />}
    </button>
  );

  return (
    <div className={`shell ${signedIn ? 'shell--work' : 'shell--public'}`}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div role="status" aria-live="polite" data-testid="route-announcer" className="sr-only">
        {announcement}
      </div>

      <header className="bar">
        <div className="bar__row">
          <Link to={signedIn ? '/dashboard' : '/'} aria-label="TalentSphere home" className="brand">
            <BrandMark />
            <span className="brand__name">TalentSphere</span>
          </Link>
          <nav aria-label="Main Navigation" className="bar__nav">
            {[...main.filter((item) => item !== messages), ...more].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                data-testid={item.testId}
                aria-current={current(item.path)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="bar__end">
            {signedIn && !restricted && (
              <button
                type="button"
                className="icon-btn bar__wide"
                aria-label="Go to page"
                aria-keyshortcuts="Control+K Meta+K"
                title="Go to page (Ctrl K)"
                onClick={() => setPaletteOpen(true)}
              >
                <SearchIcon size={20} />
              </button>
            )}
            {messages && (
              <Link
                to={messages.path}
                className="icon-btn bar__wide"
                data-testid={messages.testId}
                aria-label={messages.label}
                title={messages.label}
                aria-current={current(messages.path)}
              >
                <MessagesIcon size={20} />
              </Link>
            )}
            {showBell && (
              <Link
                to="/notifications"
                className="icon-btn bar__wide"
                data-testid="nav-notifications"
                aria-label={bellName}
                title="Notifications"
                aria-current={current('/notifications')}
              >
                <BellIcon size={20} />
                {unread > 0 && (
                  <span data-testid="notifications-badge" className="count">
                    {count}
                  </span>
                )}
              </Link>
            )}
            {showBell && (
              <Link
                to="/notifications"
                className="icon-btn bar__narrow"
                data-testid="bar-notifications"
                aria-label={bellName}
                aria-current={current('/notifications')}
              >
                <BellIcon />
                {unread > 0 && (
                  <span className="count" aria-hidden="true">
                    {count}
                  </span>
                )}
              </Link>
            )}
            {!signedIn && (
              <>
                <Link to="/login" data-testid="nav-login" className="bar__signin">
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  data-testid="nav-signup"
                  className="btn btn--primary btn--sm bar__signup"
                >
                  Create account
                </Link>
              </>
            )}
            {signedIn && (
              <div className="bar__wide bar__account" ref={accountArea}>
                <button
                  type="button"
                  ref={accountButton}
                  className="icon-btn icon-btn--account"
                  data-testid="account-menu-toggle"
                  aria-expanded={accountOpen}
                  aria-controls={accountOpen ? 'account-menu-panel' : undefined}
                  title={name}
                  onClick={() => setAccountOpen((open) => !open)}
                >
                  <span aria-hidden="true">{initials(name)}</span>
                  <span className="sr-only" data-testid="account-label">
                    {name ? `Account: ${name}` : 'Account'}
                  </span>
                </button>
                {accountOpen && (
                  <div
                    id="account-menu-panel"
                    className="bar__panel"
                    data-testid="account-menu"
                    data-closes-on-navigate
                  >
                    {who}
                    {account.map((item) => link(item))}
                    {signOutButton}
                  </div>
                )}
              </div>
            )}
            {menuToggle}
          </div>
        </div>

        {menuOpen && (
          <div className="menu" id="mobile-navigation" data-closes-on-navigate>
            <nav aria-label="Menu" data-testid="mobile-menu" className="menu__cols">
              {[...main, ...account, ...more].map((item) =>
                link(item, `mobile-nav-${item.path.slice(1)}`)
              )}
              {!signedIn && (
                <>
                  <Link to="/signup" className="nav-link" data-testid="mobile-nav-signup">
                    Create account
                  </Link>
                  <Link to="/login" className="nav-link" data-testid="mobile-nav-login">
                    Sign in
                  </Link>
                </>
              )}
            </nav>
            {signedIn && (
              <div className="menu__foot">
                {who}
                {signOutButton}
              </div>
            )}
          </div>
        )}
      </header>

      {!online && (
        <div className="offline" role="status">
          You are offline. Pages and changes will not load or save until you reconnect.
        </div>
      )}
      {reconnected && (
        <div className="offline" role="status" data-testid="back-online">
          You are back online.
        </div>
      )}

      <main id="main-content" tabIndex={-1} className="main">
        <RouteErrorBoundary resetKey={pathname}>
          <Suspense
            fallback={
              <div className="page">
                <Loading label="Loading page…" />
              </div>
            }
          >
            <Outlet />
            <AfterNavigation shown={pageShown} announce={setAnnouncement} />
          </Suspense>
        </RouteErrorBoundary>
        <DurabilityNotice />
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} TalentSphere</span>
        <nav aria-label="Footer">
          {!signedIn && <Link to="/jobs">Jobs</Link>}
          <Link to="/checkout">Pricing</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          {SUPPORT_EMAIL && (
            <a href={`mailto:${SUPPORT_EMAIL}`} data-testid="footer-email">
              Contact support
            </a>
          )}
        </nav>
      </footer>

      {signedIn && !restricted && (
        <nav aria-label="Main Navigation" className="tabs" data-testid="tab-bar">
          {main.map(({ icon: Icon, ...item }) => (
            <Link
              key={item.path}
              to={item.path}
              data-testid={item.testId.replace('nav-', 'tab-')}
              aria-current={current(item.path)}
            >
              {Icon && <Icon />}
              {item.label}
            </Link>
          ))}
        </nav>
      )}

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        items={
          showBell
            ? [...main, { label: 'Notifications', path: '/notifications' }, ...account, ...more]
            : main
        }
      />
    </div>
  );
};

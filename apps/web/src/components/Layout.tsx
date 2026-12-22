import React, { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { describePwaCapability, usePwaCapability } from '../pwa.js';
import { apiJson } from '../lib/api.js';
import { NOTIFICATIONS_EVENT } from '../lib/notifications.js';
import { useSession } from '../lib/SessionContext.js';
import { getStoredUser } from '../lib/session.js';
import { CommandPalette } from './CommandPalette.js';
import { DurabilityNotice } from './DurabilityNotice.js';
import { RouteErrorBoundary } from './RouteErrorBoundary.js';
import { destinationsFor, isCurrent, type NavItem } from './navigation.js';
import { BellIcon, BrandMark, CloseIcon, MenuIcon } from './ui/Icons.js';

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
 * The frame around every page (styles/shell.css). Signed in: a rail from
 * 1024 px, a top bar and a tab bar below that. Signed out: a top bar.
 */
export const Layout: React.FC = () => {
  const location = useLocation();
  const { pathname } = location;
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const session = useSession();
  const online = useOnline();
  const reconnected = useReconnected(online);
  const pwa = describePwaCapability(usePwaCapability());
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const menuButton = useRef<HTMLButtonElement>(null);
  const accountButton = useRef<HTMLButtonElement>(null);
  const accountArea = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Until the server answers, the roles saved at sign-in choose the
  // navigation, so it does not change shape on every load.
  const signedIn = session.status !== 'anonymous';
  const stored = getStoredUser();
  const roles = session.user?.roles ?? (stored?.roles as string[] | undefined) ?? [];
  const restricted = session.isRestricted;
  const { main, more, account } = destinationsFor({ signedIn, restricted, roles });
  const email = session.user?.email ?? stored?.email;
  const name = session.profile?.fullName ?? email;
  const showBell = signedIn && !restricted;
  const unread = useUnreadCount(session.status === 'ready' && !restricted, pathname);

  useEffect(() => {
    setMenuOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  // After a route change: start at the top, say where we are, keep focus in the page.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    // Back and Forward keep the scroll position the browser restores.
    if (navigationType !== 'POP') window.scrollTo(0, 0);
    // Pages set document.title in their own effects, which run before this one.
    setAnnouncement(document.title);
    const active = document.activeElement;
    if (active === document.body || active?.closest('[data-closes-on-navigate]')) {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
  }, [pathname, navigationType]);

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
  const bellName = unread > 0 ? `Notifications, ${unread} unread` : 'Notifications';

  const menuToggle = (
    <button
      type="button"
      ref={menuButton}
      className="icon-btn bar__toggle"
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
            TalentSphere
          </Link>
          {!signedIn && (
            <nav aria-label="Main Navigation" className="bar__nav">
              {main.map((item) => (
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
          )}
          <div className="bar__end">
            {showBell && (
              <Link
                to="/notifications"
                className="icon-btn"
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
            {menuToggle}
          </div>
        </div>

        {signedIn && (
          <>
            <div className="rail__only rail__scroll">
              {!restricted && (
                <button type="button" className="rail__find" onClick={() => setPaletteOpen(true)}>
                  Go to page
                  <kbd aria-hidden="true">Ctrl K</kbd>
                </button>
              )}
              <nav aria-label="Main Navigation">
                <div className="rail__group">
                  {main.map((item) => link(item))}
                  {showBell && (
                    <Link
                      to="/notifications"
                      className="nav-link"
                      data-testid="nav-notifications"
                      aria-label={bellName}
                      aria-current={current('/notifications')}
                    >
                      Notifications
                      {unread > 0 && (
                        <span data-testid="notifications-badge" className="count">
                          {count}
                        </span>
                      )}
                    </Link>
                  )}
                </div>
                {more.length > 0 && (
                  <div className="rail__group">{more.map((item) => link(item))}</div>
                )}
              </nav>
            </div>
            <div className="rail__only rail__account" ref={accountArea}>
              {accountOpen && (
                <div
                  id="account-menu-panel"
                  className="rail__panel"
                  data-testid="account-menu"
                  data-closes-on-navigate
                >
                  {who}
                  {account.map((item) => link(item))}
                  {signOutButton}
                </div>
              )}
              <button
                type="button"
                ref={accountButton}
                className="nav-link"
                data-testid="account-menu-toggle"
                aria-expanded={accountOpen}
                aria-controls={accountOpen ? 'account-menu-panel' : undefined}
                aria-label={name ? undefined : 'Account'}
                onClick={() => setAccountOpen((open) => !open)}
              >
                <span className="rail__name" data-testid="account-label" title={name}>
                  {name ?? 'Account'}
                </span>
                <span aria-hidden="true">{accountOpen ? '–' : '+'}</span>
              </button>
            </div>
          </>
        )}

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
          <Outlet />
        </RouteErrorBoundary>
        <DurabilityNotice />
      </main>

      <footer className="foot">
        <span>© 2026 TalentSphere</span>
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
        {/* Measured, not claimed (pwa.ts). */}
        <span className="foot__state" data-testid="pwa-status" title={pwa.detail}>
          <span
            aria-hidden="true"
            className={`foot__dot foot__dot--${pwa.tone}`}
            data-testid={`pwa-status-tone-${pwa.tone}`}
          />
          App {pwa.label.toLowerCase()}
        </span>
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

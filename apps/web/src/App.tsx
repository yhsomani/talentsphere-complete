import React, { useRef } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { SessionProvider, useSession } from './lib/SessionContext.js';
import { RestrictedPage } from './components/RestrictedNotice.js';
import { Layout } from './components/Layout.js';
import { LandingPage } from './pages/LandingPage.js';
import { DashboardPage } from './pages/DashboardPage.js';
import { LoginPage } from './pages/LoginPage.js';
import { SignUpPage } from './pages/SignUpPage.js';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage.js';
import { ResetPasswordPage } from './pages/ResetPasswordPage.js';
import { CheckoutPage } from './pages/CheckoutPage.js';
import { EvidencePage } from './pages/EvidencePage.js';
import { AssessmentsPage } from './pages/AssessmentsPage.js';
import { JobsPage } from './pages/JobsPage.js';
import { JobDetailPage } from './pages/JobDetailPage.js';
import { ApplicationsPage } from './pages/ApplicationsPage.js';
import { ProfilePage } from './pages/ProfilePage.js';
import { SettingsPage } from './pages/SettingsPage.js';
import { PortfolioPage } from './pages/PortfolioPage.js';
import { ResumesPage } from './pages/ResumesPage.js';
import { NetworkPage } from './pages/NetworkPage.js';
import { LearningPage } from './pages/LearningPage.js';
import { HiringPage } from './pages/HiringPage.js';
import { HiringJobPage } from './pages/HiringJobPage.js';
import { ReferencePage } from './pages/ReferencePage.js';
import { NotificationsPage } from './pages/NotificationsPage.js';
import { MessagesPage } from './pages/MessagesPage.js';
import { ConversationPage } from './pages/ConversationPage.js';
import { NotFoundPage } from './pages/NotFoundPage.js';
import { PrivacyPage } from './pages/PrivacyPage.js';
import { TermsPage } from './pages/TermsPage.js';
import { AdminPage } from './pages/AdminPage.js';
import { ModerationPage } from './pages/ModerationPage.js';
import { ReportsPage } from './pages/ReportsPage.js';
import { VerifyPage } from './pages/VerifyPage.js';
import { CoursePage } from './pages/CoursePage.js';
import { CareerPage } from './pages/CareerPage.js';
import { ImportPage } from './pages/ImportPage.js';
import { GoalPage } from './pages/GoalPage.js';

// QW-04: authenticated workspaces are reachable only with a session;
// anyone else is sent to /login with the requested destination preserved in
// ?return= (SSOT auth contract), so signing in resumes the deep link instead
// of silently dropping the user on /dashboard.
const RequireAuth: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const location = useLocation();
  const { account } = useSession();
  const wasSignedIn = useRef(account !== null);
  // Another account gets new pages: a form filled in by one person must not be
  // saved by the next, who may have signed in from another tab (GAP-324).
  if (account !== null) return <React.Fragment key={account}>{children}</React.Fragment>;
  // Signed out while the page was open, here or in another tab: plain sign-in.
  if (wasSignedIn.current) return <Navigate to="/login" replace />;
  const from = `${location.pathname}${location.search}`;
  return <Navigate to={`/login?return=${encodeURIComponent(from)}`} replace />;
};

/** A public page that shows more to a signed-in person: built anew for each of them, as above. */
const PerAccount: React.FC<{ children: React.ReactElement }> = ({ children }) => (
  <React.Fragment key={useSession().account}>{children}</React.Fragment>
);

const guarded = (element: React.ReactElement) => <RequireAuth>{element}</RequireAuth>;

/** The API refuses a restricted account here, so say that instead of showing forms that cannot work. */
const RequireUnrestricted: React.FC<{ children: React.ReactElement }> = ({ children }) =>
  useSession().isRestricted ? <RestrictedPage /> : children;

const guardedUnrestricted = (element: React.ReactElement) =>
  guarded(<RequireUnrestricted>{element}</RequireUnrestricted>);

export const App: React.FC = () => {
  return (
    <SessionProvider>
      {/* Signing out and leaving the page are one step: a navigation that waits would
          let RequireAuth send the person to sign-in first. */}
      <BrowserRouter useTransitions={false}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<LandingPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="signup" element={<SignUpPage />} />
            <Route path="forgot-password" element={<ForgotPasswordPage />} />
            {/* Reached from the emailed reset link, without a session. */}
            <Route path="reset-password" element={<ResetPasswordPage />} />
            <Route
              path="checkout"
              element={
                <PerAccount>
                  <CheckoutPage />
                </PerAccount>
              }
            />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="terms" element={<TermsPage />} />
            {/* Job browsing is public; applying requires a session. */}
            <Route
              path="jobs"
              element={
                <PerAccount>
                  <JobsPage />
                </PerAccount>
              }
            />
            <Route
              path="jobs/:id"
              element={
                <PerAccount>
                  <JobDetailPage />
                </PerAccount>
              }
            />
            {/* A referee responds from an emailed link, without an account. */}
            <Route path="reference/:id" element={<ReferencePage />} />
            <Route path="verify/:hash" element={<VerifyPage />} />
            <Route path="dashboard" element={guarded(<DashboardPage />)} />
            <Route path="applications" element={guarded(<ApplicationsPage />)} />
            <Route path="evidence" element={guardedUnrestricted(<EvidencePage />)} />
            <Route path="import" element={guardedUnrestricted(<ImportPage />)} />
            <Route path="goal" element={guardedUnrestricted(<GoalPage />)} />
            <Route path="profile" element={guarded(<ProfilePage />)} />
            <Route path="settings" element={guardedUnrestricted(<SettingsPage />)} />
            <Route path="portfolio" element={guardedUnrestricted(<PortfolioPage />)} />
            <Route path="resumes" element={guardedUnrestricted(<ResumesPage />)} />
            <Route path="network" element={guardedUnrestricted(<NetworkPage />)} />
            <Route path="learning" element={guardedUnrestricted(<LearningPage />)} />
            <Route path="learning/:id" element={guardedUnrestricted(<CoursePage />)} />
            <Route path="career" element={guardedUnrestricted(<CareerPage />)} />
            <Route path="notifications" element={guardedUnrestricted(<NotificationsPage />)} />
            <Route path="messages" element={guardedUnrestricted(<MessagesPage />)} />
            <Route path="messages/:id" element={guardedUnrestricted(<ConversationPage />)} />
            <Route path="hiring" element={guarded(<HiringPage />)} />
            <Route path="hiring/jobs/:id" element={guardedUnrestricted(<HiringJobPage />)} />
            <Route path="assessments" element={guardedUnrestricted(<AssessmentsPage />)} />
            <Route path="admin" element={guarded(<AdminPage />)} />
            <Route path="moderation" element={guarded(<ModerationPage />)} />
            <Route path="reports" element={guarded(<ReportsPage />)} />
            {/* Catch-all: friendly 404 page for any unknown route */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SessionProvider>
  );
};

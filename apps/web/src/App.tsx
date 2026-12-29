import React, { useRef } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { SessionProvider, useSession } from './lib/SessionContext.js';
import { RestrictedPage } from './components/RestrictedNotice.js';
import { Layout } from './components/Layout.js';
import { page } from './lib/page.js';
import { LandingPage } from './pages/LandingPage.js';
import { NotFoundPage } from './pages/NotFoundPage.js';

// Each page is its own download, fetched when it is first opened, so a visitor
// does not wait for the pages they never see. Layout shows a placeholder
// meanwhile, and RouteErrorBoundary handles a page that cannot be fetched.
const DashboardPage = page(() => import('./pages/DashboardPage.js'), 'DashboardPage');
const LoginPage = page(() => import('./pages/LoginPage.js'), 'LoginPage');
const SignUpPage = page(() => import('./pages/SignUpPage.js'), 'SignUpPage');
const ForgotPasswordPage = page(
  () => import('./pages/ForgotPasswordPage.js'),
  'ForgotPasswordPage'
);
const ResetPasswordPage = page(() => import('./pages/ResetPasswordPage.js'), 'ResetPasswordPage');
const CheckoutPage = page(() => import('./pages/CheckoutPage.js'), 'CheckoutPage');
const EvidencePage = page(() => import('./pages/EvidencePage.js'), 'EvidencePage');
const AssessmentsPage = page(() => import('./pages/AssessmentsPage.js'), 'AssessmentsPage');
const JobsPage = page(() => import('./pages/JobsPage.js'), 'JobsPage');
const JobDetailPage = page(() => import('./pages/JobDetailPage.js'), 'JobDetailPage');
const ApplicationsPage = page(() => import('./pages/ApplicationsPage.js'), 'ApplicationsPage');
const ProfilePage = page(() => import('./pages/ProfilePage.js'), 'ProfilePage');
const SettingsPage = page(() => import('./pages/SettingsPage.js'), 'SettingsPage');
const PortfolioPage = page(() => import('./pages/PortfolioPage.js'), 'PortfolioPage');
const ResumesPage = page(() => import('./pages/ResumesPage.js'), 'ResumesPage');
const NetworkPage = page(() => import('./pages/NetworkPage.js'), 'NetworkPage');
const LearningPage = page(() => import('./pages/LearningPage.js'), 'LearningPage');
const HiringPage = page(() => import('./pages/HiringPage.js'), 'HiringPage');
const HiringJobPage = page(() => import('./pages/HiringJobPage.js'), 'HiringJobPage');
const ReferencePage = page(() => import('./pages/ReferencePage.js'), 'ReferencePage');
const NotificationsPage = page(() => import('./pages/NotificationsPage.js'), 'NotificationsPage');
const MessagesPage = page(() => import('./pages/MessagesPage.js'), 'MessagesPage');
const ConversationPage = page(() => import('./pages/ConversationPage.js'), 'ConversationPage');
const PrivacyPage = page(() => import('./pages/PrivacyPage.js'), 'PrivacyPage');
const TermsPage = page(() => import('./pages/TermsPage.js'), 'TermsPage');
const AdminPage = page(() => import('./pages/AdminPage.js'), 'AdminPage');
const ModerationPage = page(() => import('./pages/ModerationPage.js'), 'ModerationPage');
const ReportsPage = page(() => import('./pages/ReportsPage.js'), 'ReportsPage');
const VerifyPage = page(() => import('./pages/VerifyPage.js'), 'VerifyPage');
const CoursePage = page(() => import('./pages/CoursePage.js'), 'CoursePage');
const CareerPage = page(() => import('./pages/CareerPage.js'), 'CareerPage');
const ImportPage = page(() => import('./pages/ImportPage.js'), 'ImportPage');
const GoalPage = page(() => import('./pages/GoalPage.js'), 'GoalPage');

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

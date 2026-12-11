import { useEffect, useState } from 'react';
import './styles/saas.css';
import {
  ChangelogPage,
  ForgotPasswordPage,
  HomePage,
  LoginPage,
  NotFoundPage,
  OnboardingPage,
  PricingPage,
  SignupPage,
  VerifyOtpPage,
} from './pages/PublicPages';
import {
  AuditLogPage,
  BillingPage,
  DashboardPage,
  ProjectDetailPage,
  ProjectsPage,
  SettingsNotificationsPage,
  SettingsProfilePage,
  SettingsSecurityPage,
  TeamPage,
} from './pages/AppPages';

const THEME_KEY = 'boodoo_saas_theme';

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname || '/');
  const [dark, setDark] = useState(() => localStorage.getItem(THEME_KEY) === 'dark');

  useEffect(() => {
    const theme = dark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-boodoo-theme', theme);
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [dark]);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextPath: string) => {
    if (nextPath !== path) {
      window.history.pushState({}, '', nextPath);
      setPath(nextPath);
      window.scrollTo(0, 0);
    }
  };

  const toggleTheme = () => setDark((prev) => !prev);
  const navProps = { currentPath: path, onNavigate: navigate, dark, onToggleTheme: toggleTheme };

  switch (path) {
    case '/':
      return <HomePage {...navProps} />;
    case '/pricing':
      return <PricingPage {...navProps} />;
    case '/changelog':
      return <ChangelogPage {...navProps} />;
    case '/login':
      return <LoginPage {...navProps} />;
    case '/signup':
      return <SignupPage {...navProps} />;
    case '/forgot-password':
      return <ForgotPasswordPage {...navProps} />;
    case '/verify-otp':
      return <VerifyOtpPage {...navProps} />;
    case '/onboarding':
      return <OnboardingPage {...navProps} />;
    case '/app':
      return <DashboardPage {...navProps} />;
    case '/app/projects':
      return <ProjectsPage {...navProps} />;
    case '/app/project-detail':
      return <ProjectDetailPage {...navProps} />;
    case '/app/team':
      return <TeamPage {...navProps} />;
    case '/app/billing':
      return <BillingPage {...navProps} />;
    case '/app/audit-log':
      return <AuditLogPage {...navProps} />;
    case '/app/settings-profile':
      return <SettingsProfilePage {...navProps} />;
    case '/app/settings-notifications':
      return <SettingsNotificationsPage {...navProps} />;
    case '/app/settings-security':
      return <SettingsSecurityPage {...navProps} />;
    default:
      return <NotFoundPage {...navProps} />;
  }
}

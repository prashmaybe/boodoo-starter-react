import { useState, type ReactNode } from 'react';

export interface NavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  dark: boolean;
  onToggleTheme: () => void;
}

interface AppShellProps extends NavProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { path: '/app', label: 'Dashboard', icon: 'dashboard' },
  { path: '/app/projects', label: 'Projects', icon: 'projects' },
  { path: '/app/team', label: 'Team', icon: 'team' },
  { path: '/app/billing', label: 'Billing', icon: 'billing' },
  { path: '/app/audit-log', label: 'Audit Log', icon: 'audit' },
  { path: '/app/settings-profile', label: 'Settings', icon: 'settings' },
];

function NavIcon({ name }: { name: string }) {
  switch (name) {
    case 'dashboard':
      return (
        <svg className="sidebar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="7" height="9" rx="1" />
          <rect x="14" y="3" width="7" height="5" rx="1" />
          <rect x="14" y="12" width="7" height="9" rx="1" />
          <rect x="3" y="16" width="7" height="5" rx="1" />
        </svg>
      );
    case 'projects':
      return (
        <svg className="sidebar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      );
    case 'team':
      return (
        <svg className="sidebar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'billing':
      return (
        <svg className="sidebar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="1" y="4" width="22" height="16" rx="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
        </svg>
      );
    case 'audit':
      return (
        <svg className="sidebar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case 'settings':
      return (
        <svg className="sidebar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
    default:
      return (
        <svg className="sidebar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      );
  }
}

export function AppShell({ currentPath, onNavigate, dark, onToggleTheme, children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('boodoo_saas_sidebar_collapsed') === 'true');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);

  const toggleSidebar = () => {
    const next = !collapsed;
    setCollapsed(next);
    localStorage.setItem('boodoo_saas_sidebar_collapsed', String(next));
  };

  return (
    <div className="d-flex min-vh-100 bg-body">
      <aside className={`sidebar border-end px-0.5 py-1 d-none d-lg-flex flex-column ${collapsed ? 'sidebar--collapsed' : ''}`}>
        <div className="d-flex align-items-center justify-content-between mb-4">
          <a
            href="/"
            className="fw-bold fs-5 text-decoration-none sidebar__brand-text"
            title="BooDoo SaaS Home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
          >
            <span>BooDoo SaaS</span>
          </a>
          <span className="badge bg-primary sidebar__badge">Pro</span>
        </div>
        <nav className="nav flex-column gap-1 flex-grow-1" aria-label="App navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                className={`nav-link rounded px-3 py-2 d-flex align-items-center gap-2 ${isActive ? 'active fw-semibold' : ''}`}
                title={item.label}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
              >
                <NavIcon name={item.icon} />
                <span className="sidebar__label">{item.label}</span>
              </a>
            );
          })}
          <a
            href="/login"
            className="nav-link rounded px-3 py-2 mt-auto d-flex align-items-center gap-2"
            title="Sign Out"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/login');
            }}
          >
            <NavIcon name="logout" />
            <span className="sidebar__label">Sign Out</span>
          </a>
        </nav>
      </aside>

      <div className="flex-grow-1 d-flex flex-column min-w-0">
        <header className="navbar border-bottom px-2 py-0.5 d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm d-none d-lg-inline-flex align-items-center gap-1"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
              onClick={toggleSidebar}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
              </svg>
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm d-lg-none d-inline-flex align-items-center gap-1"
              title="Toggle navigation"
              aria-expanded={mobileOpen}
              aria-controls="mobile-sidebar"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <span>Menu</span>
            </button>
            <span className="text-body-secondary small">Workspace: Acme Corp</span>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-1"
              title={`Switch to ${dark ? 'Light Mode' : 'Dark Mode'}`}
              aria-pressed={dark}
              onClick={onToggleTheme}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
              <span className="saas-theme-label">{dark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <div className="notification-center">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm notification-center__trigger d-inline-flex align-items-center gap-1"
                title="Notifications"
                onClick={() => setAlertsOpen(!alertsOpen)}
              >
                <span>Alerts</span>
                <span className="badge bg-danger rounded-pill notification-center__badge">{unreadCount}</span>
              </button>
              {alertsOpen && (
                <div className="notification-center__panel position-absolute end-0 mt-2">
                  <div className="notification-center__header">
                    <span className="fw-semibold small">Notifications</span>
                    <button
                      type="button"
                      className="btn btn-link btn-sm p-0 text-decoration-none"
                      title="Mark all notifications as read"
                      onClick={() => setUnreadCount(0)}
                    >
                      <span>Mark all read</span>
                    </button>
                  </div>
                  <ul className="notification-center__list">
                    <li className={`notification-center__item ${unreadCount > 0 ? 'notification-center__item--unread' : ''}`}>
                      <div>
                        <p className="mb-1 small">API usage reached 85% of monthly quota</p>
                        <span className="text-body-secondary saas-meta">1h ago</span>
                      </div>
                    </li>
                    <li className={`notification-center__item ${unreadCount > 0 ? 'notification-center__item--unread' : ''}`}>
                      <div>
                        <p className="mb-1 small">New team member Maya Lin joined Acme Corp</p>
                        <span className="text-body-secondary saas-meta">3h ago</span>
                      </div>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </header>

        {mobileOpen && (
          <nav id="mobile-sidebar" className="d-lg-none border-bottom p-3 bg-body" aria-label="Mobile navigation">
            <div className="d-flex flex-column gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className={`nav-link rounded px-3 py-2 ${currentPath === item.path ? 'active fw-semibold' : ''}`}
                  title={item.label}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate(item.path);
                  }}
                >
                  <span>{item.label}</span>
                </a>
              ))}
              <a
                href="/login"
                className="nav-link rounded px-3 py-2"
                title="Sign Out"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate('/login');
                }}
              >
                <span>Sign Out</span>
              </a>
            </div>
          </nav>
        )}

        <main className="p-2 flex-grow-1 w-100">
          <div className="container-fluid d-flex flex-column gap-4">{children}</div>
        </main>
      </div>
    </div>
  );
}

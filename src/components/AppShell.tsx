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

const NAV_ICON_CLASSES: Record<string, string> = {
  dashboard: 'hi-layout-dashboard',
  projects: 'hi-folder',
  team: 'hi-users',
  billing: 'hi-credit-card',
  audit: 'hi-file-text',
  settings: 'hi-settings',
};

function NavIcon({ name }: { name: string }) {
  const iconClass = NAV_ICON_CLASSES[name] ?? 'hi-log-out';
  return <i className={`sidebar__icon ${iconClass}`} aria-hidden="true" />;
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
        <div className="d-flex align-items-center justify-content-between mb-2 px-0.5">
          <a
            href="/"
            className="fw-bold text-decoration-none sidebar__brand-text"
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
                className={`nav-link rounded px-3 py-2 d-flex align-items-center gap-1 ${isActive ? 'active fw-semibold' : ''}`}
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
            className="nav-link rounded px-3 py-2 mt-auto d-flex align-items-center gap-1"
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
          <div className="d-flex align-items-center gap-1">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm d-none d-lg-inline-flex align-items-center gap-1"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
              onClick={toggleSidebar}
            >
              <i className="hi-panel-left" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm d-lg-none d-inline-flex align-items-center gap-1"
              title="Toggle navigation"
              aria-expanded={mobileOpen}
              aria-controls="mobile-sidebar"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <i className="hi-menu" aria-hidden="true" />
              <span>Menu</span>
            </button>
            <span className="text-body-secondary small">Workspace: Acme Corp</span>
          </div>

          <div className="d-flex align-items-center gap-1">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-0.5"
              title={`Switch to ${dark ? 'Light Mode' : 'Dark Mode'}`}
              aria-pressed={dark}
              onClick={onToggleTheme}
            >
              <i className={dark ? 'hi-sun' : 'hi-moon'} aria-hidden="true" />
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
                        <p className="small">API usage reached 85% of monthly quota</p>
                        <span className="text-body-secondary saas-meta">1h ago</span>
                      </div>
                    </li>
                    <li className={`notification-center__item ${unreadCount > 0 ? 'notification-center__item--unread' : ''}`}>
                      <div>
                        <p className="small">New team member Maya Lin joined Acme Corp</p>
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
          <div className="container-fluid d-flex flex-column gap-1">{children}</div>
        </main>
      </div>
    </div>
  );
}

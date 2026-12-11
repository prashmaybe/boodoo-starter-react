import { useState } from 'react';
import { AppShell, type NavProps } from '../components/AppShell';

export function DashboardPage(props: NavProps) {
  const [showKey, setShowKey] = useState(false);

  return (
    <AppShell {...props}>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h1 className="h3 fw-bold mb-1">Dashboard</h1>
          <p className="text-body-secondary small mb-0">Welcome back — here is an overview of your workspace.</p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <a
            href="/app/team"
            className="btn btn-outline-secondary btn-sm"
            title="Invite Member"
            onClick={(e) => {
              e.preventDefault();
              props.onNavigate('/app/team');
            }}
          >
            <span>Invite Member</span>
          </a>
          <a
            href="/app/projects"
            className="btn btn-primary btn-sm"
            title="New Project"
            onClick={(e) => {
              e.preventDefault();
              props.onNavigate('/app/projects');
            }}
          >
            <span>+ New Project</span>
          </a>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-sm-6 col-xl-3">
          <div className="card p-3">
            <p className="text-body-secondary small mb-1">Monthly Recurring Revenue</p>
            <div className="d-flex align-items-baseline justify-content-between">
              <span className="h4 fw-bold mb-0">$24,850</span>
              <span className="badge bg-success">+14.2%</span>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="card p-3">
            <p className="text-body-secondary small mb-1">Active Users</p>
            <div className="d-flex align-items-baseline justify-content-between">
              <span className="h4 fw-bold mb-0">1,420</span>
              <span className="badge bg-success">+8.1%</span>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="card p-3">
            <p className="text-body-secondary small mb-1">API Requests (30d)</p>
            <div className="d-flex align-items-baseline justify-content-between">
              <span className="h4 fw-bold mb-0">420,100</span>
              <span className="badge bg-warning text-dark">84% quota</span>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="card p-3">
            <p className="text-body-secondary small mb-1">Net Churn</p>
            <div className="d-flex align-items-baseline justify-content-between">
              <span className="h4 fw-bold mb-0">0.8%</span>
              <span className="badge bg-primary">-0.3%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h5 fw-semibold mb-0">Workspace Quotas</h2>
              <a
                href="/app/billing"
                className="small text-decoration-none"
                title="Manage Plan"
                onClick={(e) => {
                  e.preventDefault();
                  props.onNavigate('/app/billing');
                }}
              >
                <span>Manage Plan</span>
              </a>
            </div>
            <div className="usage-meter mb-3">
              <div className="usage-meter__header">
                <span>API Requests</span>
                <span>85,000 / 100,000</span>
              </div>
              <div className="usage-meter__bar"><div className="usage-meter__fill w-75" /></div>
            </div>
            <div className="usage-meter mb-3">
              <div className="usage-meter__header">
                <span>Storage</span>
                <span>14.2 GB / 50 GB</span>
              </div>
              <div className="usage-meter__bar"><div className="usage-meter__fill w-25" /></div>
            </div>
            <div className="usage-meter">
              <div className="usage-meter__header">
                <span>Team Seats</span>
                <span>8 / 15 seats</span>
              </div>
              <div className="usage-meter__bar"><div className="usage-meter__fill w-50" /></div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h5 fw-semibold mb-0">Production API Key</h2>
              <a
                href="/app/settings-security"
                className="small text-decoration-none"
                title="Security Settings"
                onClick={(e) => {
                  e.preventDefault();
                  props.onNavigate('/app/settings-security');
                }}
              >
                <span>Security Settings</span>
              </a>
            </div>
            <form className="api-key-field" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="react-api-key" className="visually-hidden">API Key</label>
              <input
                id="react-api-key"
                name="apiKey"
                type={showKey ? 'text' : 'password'}
                className="api-key-field__input"
                readOnly
                value="bd_live_9f8e7d6c5b4a3210"
              />
              <div className="api-key-field__actions">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  title={showKey ? 'Hide API key' : 'Show API key'}
                  onClick={() => setShowKey(!showKey)}
                >
                  <span>{showKey ? 'Hide' : 'Show'}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  title="Copy API key"
                  onClick={() => navigator.clipboard?.writeText('bd_live_9f8e7d6c5b4a3210')}
                >
                  <span>Copy</span>
                </button>
              </div>
            </form>
            <p className="text-body-secondary small mb-0 mt-3">Use this key to authenticate server-side requests to the BooDoo API.</p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h5 fw-semibold mb-0">Recent Projects</h2>
              <a
                href="/app/projects"
                className="small text-decoration-none"
                title="View all projects"
                onClick={(e) => {
                  e.preventDefault();
                  props.onNavigate('/app/projects');
                }}
              >
                <span>View all</span>
              </a>
            </div>
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th><span className="small text-body-secondary">Project</span></th>
                    <th><span className="small text-body-secondary">Status</span></th>
                    <th><span className="small text-body-secondary">Environment</span></th>
                    <th><span className="small text-body-secondary">Updated</span></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <a
                        href="/app/project-detail"
                        className="fw-semibold text-decoration-none"
                        title="Customer Portal"
                        onClick={(e) => {
                          e.preventDefault();
                          props.onNavigate('/app/project-detail');
                        }}
                      >
                        <span>Customer Portal</span>
                      </a>
                    </td>
                    <td><span className="badge bg-success">Healthy</span></td>
                    <td><span className="small text-body-secondary">Production</span></td>
                    <td><span className="small text-body-secondary">2h ago</span></td>
                  </tr>
                  <tr>
                    <td>
                      <a
                        href="/app/project-detail"
                        className="fw-semibold text-decoration-none"
                        title="Billing Webhook"
                        onClick={(e) => {
                          e.preventDefault();
                          props.onNavigate('/app/project-detail');
                        }}
                      >
                        <span>Billing Webhook</span>
                      </a>
                    </td>
                    <td><span className="badge bg-success">Healthy</span></td>
                    <td><span className="small text-body-secondary">Production</span></td>
                    <td><span className="small text-body-secondary">5h ago</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h5 fw-semibold mb-0">Recent Activity</h2>
              <a
                href="/app/audit-log"
                className="small text-decoration-none"
                title="View audit log"
                onClick={(e) => {
                  e.preventDefault();
                  props.onNavigate('/app/audit-log');
                }}
              >
                <span>View audit log</span>
              </a>
            </div>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              <li className="d-flex justify-content-between align-items-start gap-2">
                <div>
                  <p className="mb-0 small fw-semibold">Deployed Customer Portal v2.4.1</p>
                  <span className="text-body-secondary saas-meta">by Alex Rivera</span>
                </div>
                <span className="text-body-secondary saas-meta">2h ago</span>
              </li>
              <li className="d-flex justify-content-between align-items-start gap-2">
                <div>
                  <p className="mb-0 small fw-semibold">Invited Maya Lin as Developer</p>
                  <span className="text-body-secondary saas-meta">by Sarah Chen</span>
                </div>
                <span className="text-body-secondary saas-meta">3h ago</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export function ProjectsPage(props: NavProps) {
  return (
    <AppShell {...props}>
      <h1 className="h3 fw-bold mb-0">Projects</h1>
      <div className="card p-4">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th><span>Name</span></th>
                <th><span>Status</span></th>
                <th><span>Team</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <a
                    href="/app/project-detail"
                    className="fw-semibold text-decoration-none"
                    title="Customer Portal v2"
                    onClick={(e) => {
                      e.preventDefault();
                      props.onNavigate('/app/project-detail');
                    }}
                  >
                    <span>Customer Portal v2</span>
                  </a>
                </td>
                <td><span className="badge bg-success">Active</span></td>
                <td>
                  <div className="avatar-group">
                    <span className="avatar avatar-sm bg-primary text-white">AL</span>
                    <span className="avatar avatar-sm bg-success text-white">BK</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}

export function ProjectDetailPage(props: NavProps) {
  return (
    <AppShell {...props}>
      <div>
        <a
          href="/app/projects"
          className="small text-decoration-none"
          title="Back to Projects"
          onClick={(e) => {
            e.preventDefault();
            props.onNavigate('/app/projects');
          }}
        >
          <span>← Back to Projects</span>
        </a>
        <h1 className="h3 fw-bold mt-2 mb-0">Customer Portal v2</h1>
      </div>
      <div className="card p-4">
        <div className="usage-meter">
          <div className="usage-meter__header">
            <span>Compute Quota</span>
            <span>68%</span>
          </div>
          <div className="usage-meter__bar"><div className="usage-meter__fill w-75" /></div>
        </div>
      </div>
    </AppShell>
  );
}

export function TeamPage(props: NavProps) {
  return (
    <AppShell {...props}>
      <h1 className="h3 fw-bold mb-0">Team Members</h1>
      <div className="card p-4">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th><span>Name</span></th>
                <th><span>Email</span></th>
                <th><span>Role</span></th>
                <th><span>Status</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-semibold"><span>Aarav Sharma</span></td>
                <td><span>aarav@acme.io</span></td>
                <td><span className="badge bg-secondary">Owner</span></td>
                <td><span className="badge bg-success">Active</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}

export function BillingPage(props: NavProps) {
  return (
    <AppShell {...props}>
      <h1 className="h3 fw-bold mb-0">Billing &amp; Subscription</h1>
      <div className="card p-4">
        <h2 className="h5 fw-bold mb-1">Pro Plan</h2>
        <p className="text-body-secondary mb-0">$49/month • Renews Jan 01, 2027</p>
      </div>
    </AppShell>
  );
}

export function AuditLogPage(props: NavProps) {
  return (
    <AppShell {...props}>
      <h1 className="h3 fw-bold mb-0">Audit Log</h1>
      <div className="card p-4">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th><span>Actor</span></th>
                <th><span>Action</span></th>
                <th><span>Resource</span></th>
                <th><span>Time</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-semibold"><span>aarav@acme.io</span></td>
                <td><span className="badge bg-secondary">api_key.created</span></td>
                <td className="font-monospace small"><span>bd_live_***3210</span></td>
                <td className="text-body-secondary small"><span>Today, 11:42 AM</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}

export function SettingsProfilePage(props: NavProps) {
  return (
    <AppShell {...props}>
      <h1 className="h3 fw-bold mb-0">Profile Settings</h1>
      <div className="card p-4">
        <form className="d-flex flex-column gap-3" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="pf-name" className="form-label">Full Name</label>
            <input id="pf-name" name="fullName" type="text" className="form-control" defaultValue="Aarav Sharma" />
          </div>
          <div>
            <label htmlFor="pf-email" className="form-label">Email</label>
            <input id="pf-email" name="email" type="email" className="form-control" defaultValue="aarav@acme.io" />
          </div>
          <button type="submit" className="btn btn-primary align-self-start" title="Save Changes">
            <span>Save Changes</span>
          </button>
        </form>
      </div>
    </AppShell>
  );
}

export function SettingsNotificationsPage(props: NavProps) {
  return (
    <AppShell {...props}>
      <h1 className="h3 fw-bold mb-0">Notification Preferences</h1>
      <div className="card p-4 d-flex flex-column gap-3">
        <div className="form-check form-switch">
          <input id="nt-bill" name="billing" type="checkbox" className="form-check-input" defaultChecked />
          <label htmlFor="nt-bill" className="form-check-label">Billing &amp; invoice alerts</label>
        </div>
        <div className="form-check form-switch">
          <input id="nt-sec" name="security" type="checkbox" className="form-check-input" defaultChecked />
          <label htmlFor="nt-sec" className="form-check-label">Security &amp; API key activity</label>
        </div>
      </div>
    </AppShell>
  );
}

export function SettingsSecurityPage(props: NavProps) {
  const [showKey, setShowKey] = useState(false);

  return (
    <AppShell {...props}>
      <h1 className="h3 fw-bold mb-0">Security &amp; API Keys</h1>
      <div className="card p-4">
        <h2 className="h5 fw-semibold mb-3">Production API Key</h2>
        <div className="api-key-field">
          <label htmlFor="sec-key" className="visually-hidden">API Key</label>
          <input
            id="sec-key"
            name="apiKey"
            type={showKey ? 'text' : 'password'}
            className="api-key-field__input"
            readOnly
            value="bd_live_9f8e7d6c5b4a3210"
          />
          <div className="api-key-field__actions">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              title={showKey ? 'Hide API key' : 'Show API key'}
              onClick={() => setShowKey(!showKey)}
            >
              <span>{showKey ? 'Hide' : 'Show'}</span>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              title="Copy API key"
              onClick={() => navigator.clipboard?.writeText('bd_live_9f8e7d6c5b4a3210')}
            >
              <span>Copy</span>
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

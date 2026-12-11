import type { NavProps } from '../components/AppShell';

function PublicHeader({ onNavigate, dark, onToggleTheme }: Pick<NavProps, 'onNavigate' | 'dark' | 'onToggleTheme'>) {
  return (
    <header className="navbar border-bottom px-4 py-3 d-flex align-items-center justify-content-between">
      <a
        href="/"
        className="fw-bold fs-5 text-decoration-none"
        title="BooDoo SaaS Home"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
      >
        <span>BooDoo SaaS</span>
      </a>
      <nav className="d-flex align-items-center gap-3" aria-label="Primary navigation">
        <a
          href="/pricing"
          className="text-decoration-none small"
          title="Pricing"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/pricing');
          }}
        >
          <span>Pricing</span>
        </a>
        <a
          href="/changelog"
          className="text-decoration-none small"
          title="Changelog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/changelog');
          }}
        >
          <span>Changelog</span>
        </a>
        <a
          href="/login"
          className="btn btn-outline-secondary btn-sm"
          title="Sign In"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/login');
          }}
        >
          <span>Sign In</span>
        </a>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          title={`Switch to ${dark ? 'Light Mode' : 'Dark Mode'}`}
          onClick={onToggleTheme}
        >
          <span>{dark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </nav>
    </header>
  );
}

export function HomePage(props: Pick<NavProps, 'onNavigate' | 'dark' | 'onToggleTheme'>) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicHeader {...props} />
      <main className="container py-5 flex-grow-1 text-center">
        <span className="badge bg-primary mb-3">SaaS Starter Kit</span>
        <h1 className="display-4 fw-bold mb-3">Ship your SaaS faster with BooDoo</h1>
        <p className="lead text-body-secondary mx-auto mb-4 saas-max-w-md">
          Full-featured authentication, billing, team management, and analytics dashboard built with BooDoo Framework.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <a
            href="/app"
            className="btn btn-primary btn-lg"
            title="Open Dashboard"
            onClick={(e) => {
              e.preventDefault();
              props.onNavigate('/app');
            }}
          >
            <span>Open Dashboard</span>
          </a>
          <a
            href="/signup"
            className="btn btn-outline-secondary btn-lg"
            title="Create Account"
            onClick={(e) => {
              e.preventDefault();
              props.onNavigate('/signup');
            }}
          >
            <span>Get Started</span>
          </a>
        </div>
      </main>
    </div>
  );
}

export function PricingPage(props: Pick<NavProps, 'onNavigate' | 'dark' | 'onToggleTheme'>) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicHeader {...props} />
      <main className="container py-5 flex-grow-1">
        <h1 className="display-6 fw-bold text-center mb-4">Simple, transparent pricing</h1>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card p-4 h-100">
              <h2 className="h5 fw-bold">Starter</h2>
              <p className="h3 fw-bold my-2">$0<span className="fs-6 fw-normal text-body-secondary">/mo</span></p>
              <p className="text-body-secondary small">For side projects and prototypes.</p>
              <a href="/signup" className="btn btn-outline-primary mt-auto" title="Start Free" onClick={(e) => { e.preventDefault(); props.onNavigate('/signup'); }}>
                <span>Start Free</span>
              </a>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 h-100 border-primary">
              <h2 className="h5 fw-bold">Pro</h2>
              <p className="h3 fw-bold my-2">$49<span className="fs-6 fw-normal text-body-secondary">/mo</span></p>
              <p className="text-body-secondary small">For growing teams and production apps.</p>
              <a href="/signup" className="btn btn-primary mt-auto" title="Choose Pro" onClick={(e) => { e.preventDefault(); props.onNavigate('/signup'); }}>
                <span>Choose Pro</span>
              </a>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 h-100">
              <h2 className="h5 fw-bold">Enterprise</h2>
              <p className="h3 fw-bold my-2">Custom</p>
              <p className="text-body-secondary small">Dedicated support and custom SLAs.</p>
              <a href="/signup" className="btn btn-outline-secondary mt-auto" title="Contact Sales" onClick={(e) => { e.preventDefault(); props.onNavigate('/signup'); }}>
                <span>Contact Sales</span>
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export function ChangelogPage(props: Pick<NavProps, 'onNavigate' | 'dark' | 'onToggleTheme'>) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicHeader {...props} />
      <main className="container py-5 saas-max-w-lg flex-grow-1">
        <h1 className="display-6 fw-bold mb-4">Changelog</h1>
        <div className="card p-4 mb-3">
          <div className="d-flex gap-2 mb-2">
            <span className="badge bg-primary">v1.4.2</span>
            <span className="text-body-secondary small">Dec 11, 2026</span>
          </div>
          <h2 className="h5 fw-semibold">SaaS Components &amp; Starter Kits</h2>
          <p className="text-body-secondary mb-0">Added PricingCard, UsageMeter, ApiKeyField, NotificationCenter, and AvatarGroup.</p>
        </div>
      </main>
    </div>
  );
}

export function LoginPage(props: Pick<NavProps, 'onNavigate' | 'dark' | 'onToggleTheme'>) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicHeader {...props} />
      <main className="container py-5 d-flex justify-content-center align-items-center flex-grow-1">
        <div className="card p-4 w-100 saas-max-w-sm">
          <h1 className="h4 fw-bold mb-3">Sign in to your account</h1>
          <form
            className="d-flex flex-column gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              props.onNavigate('/app');
            }}
          >
            <div>
              <label htmlFor="login-email" className="form-label">Work Email</label>
              <input id="login-email" name="email" type="email" className="form-control" required />
            </div>
            <div>
              <label htmlFor="login-pass" className="form-label">Password</label>
              <input id="login-pass" name="password" type="password" className="form-control" required />
            </div>
            <button type="submit" className="btn btn-primary w-100" title="Sign In">
              <span>Sign In</span>
            </button>
            <div className="d-flex justify-content-between small">
              <a href="/forgot-password" title="Forgot Password" onClick={(e) => { e.preventDefault(); props.onNavigate('/forgot-password'); }}>
                <span>Forgot password?</span>
              </a>
              <a href="/signup" title="Create Account" onClick={(e) => { e.preventDefault(); props.onNavigate('/signup'); }}>
                <span>Create account</span>
              </a>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export function SignupPage(props: Pick<NavProps, 'onNavigate' | 'dark' | 'onToggleTheme'>) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicHeader {...props} />
      <main className="container py-5 d-flex justify-content-center align-items-center flex-grow-1">
        <div className="card p-4 w-100 saas-max-w-sm">
          <h1 className="h4 fw-bold mb-3">Create your account</h1>
          <form
            className="d-flex flex-column gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              props.onNavigate('/onboarding');
            }}
          >
            <div>
              <label htmlFor="su-name" className="form-label">Full Name</label>
              <input id="su-name" name="fullName" type="text" className="form-control" required />
            </div>
            <div>
              <label htmlFor="su-email" className="form-label">Work Email</label>
              <input id="su-email" name="email" type="email" className="form-control" required />
            </div>
            <div>
              <label htmlFor="su-pass" className="form-label">Password</label>
              <input id="su-pass" name="password" type="password" className="form-control" required />
            </div>
            <button type="submit" className="btn btn-primary w-100" title="Create Account">
              <span>Create Account</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export function ForgotPasswordPage(props: Pick<NavProps, 'onNavigate' | 'dark' | 'onToggleTheme'>) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicHeader {...props} />
      <main className="container py-5 d-flex justify-content-center align-items-center flex-grow-1">
        <div className="card p-4 w-100 saas-max-w-sm">
          <h1 className="h4 fw-bold mb-3">Reset your password</h1>
          <form
            className="d-flex flex-column gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              props.onNavigate('/login');
            }}
          >
            <div>
              <label htmlFor="fp-email" className="form-label">Work Email</label>
              <input id="fp-email" name="email" type="email" className="form-control" required />
            </div>
            <button type="submit" className="btn btn-primary w-100" title="Send Reset Link">
              <span>Send Reset Link</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export function VerifyOtpPage(props: Pick<NavProps, 'onNavigate' | 'dark' | 'onToggleTheme'>) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicHeader {...props} />
      <main className="container py-5 d-flex justify-content-center align-items-center flex-grow-1">
        <div className="card p-4 w-100 saas-max-w-sm">
          <h1 className="h4 fw-bold mb-3">Two-factor verification</h1>
          <form
            className="d-flex flex-column gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              props.onNavigate('/app');
            }}
          >
            <div>
              <label htmlFor="otp-code" className="form-label">6-Digit Code</label>
              <input id="otp-code" name="otp" type="text" maxLength={6} className="form-control text-center fs-4" required />
            </div>
            <button type="submit" className="btn btn-primary w-100" title="Verify">
              <span>Verify</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export function OnboardingPage(props: Pick<NavProps, 'onNavigate' | 'dark' | 'onToggleTheme'>) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicHeader {...props} />
      <main className="container py-5 d-flex justify-content-center align-items-center flex-grow-1">
        <div className="card p-4 w-100 saas-max-w-sm">
          <h1 className="h4 fw-bold mb-3">Workspace Setup</h1>
          <form
            className="d-flex flex-column gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              props.onNavigate('/app');
            }}
          >
            <div>
              <label htmlFor="ob-ws" className="form-label">Workspace Name</label>
              <input id="ob-ws" name="workspace" type="text" className="form-control" defaultValue="Acme Corp" required />
            </div>
            <div>
              <label htmlFor="ob-inv" className="form-label">Invite Teammates</label>
              <input id="ob-inv" name="invites" type="text" className="form-control" placeholder="bhavna@acme.io" />
            </div>
            <button type="submit" className="btn btn-primary w-100" title="Finish Setup">
              <span>Finish Setup</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export function NotFoundPage(props: Pick<NavProps, 'onNavigate' | 'dark' | 'onToggleTheme'>) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicHeader {...props} />
      <main className="container py-5 text-center flex-grow-1">
        <h1 className="display-4 fw-bold mb-3">404</h1>
        <p className="text-body-secondary mb-4">The page you are looking for could not be found.</p>
        <a
          href="/"
          className="btn btn-primary"
          title="Back to Home"
          onClick={(e) => {
            e.preventDefault();
            props.onNavigate('/');
          }}
        >
          <span>Back to Home</span>
        </a>
      </main>
    </div>
  );
}

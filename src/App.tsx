import { useState } from 'react';
import { useDisclosure } from 'boodoo/react';

export default function App() {
  const [dark, setDark] = useState(false);
  const { isOpen, toggle } = useDisclosure(false);

  const handleThemeToggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute('data-boodoo-theme', next ? 'dark' : 'light');
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <header className="navbar navbar-expand-lg border-bottom bg-body">
        <div className="container">
          <a className="navbar-brand fw-bold" href="/"><span>boodoo + react</span></a>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={handleThemeToggle}>
            <span>{dark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </header>

      <main className="container py-5 flex-grow-1">
        <section className="text-center mb-5">
          <span className="badge bg-primary mb-2">React + TypeScript + Vite</span>
          <h1 className="display-5 fw-bold mb-3">Boodoo React Starter</h1>
          <p className="lead text-muted mb-4">
            Pre-configured with Boodoo CSS, React hooks, and TypeScript.
          </p>
          <button type="button" className="btn btn-primary" onClick={toggle}>
            <span>{isOpen ? 'Hide Details' : 'Show Details'}</span>
          </button>
          {isOpen && (
            <div className="alert alert-info mt-4 text-start" role="status">
              <p className="mb-0">
                Powered by <code>useDisclosure</code> from <code>boodoo/react</code>.
              </p>
            </div>
          )}
        </section>

        <section className="row g-4">
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h2 className="h5 card-title">Zero Runtime Deps</h2>
                <p className="card-text text-muted">Pure CSS &amp; lightweight React adapters.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h2 className="h5 card-title">Design Tokens</h2>
                <p className="card-text text-muted">Consistent spacing, colors, and typography.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h2 className="h5 card-title">TypeScript Ready</h2>
                <p className="card-text text-muted">Full type definitions out of the box.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-top py-4">
        <div className="container text-center">
          <p className="text-muted mb-0">Built with Boodoo Framework</p>
        </div>
      </footer>
    </div>
  );
}

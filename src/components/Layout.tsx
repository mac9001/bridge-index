import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">
              <rect width="36" height="36" rx="8" fill="#131a23" stroke="#38bdf8" strokeWidth="1.4" />
              <path d="M4 25H32" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" />
              <path d="M10.5 25V11M25.5 25V11" stroke="#fb923c" strokeWidth="2.1" strokeLinecap="round" />
              <path d="M4 22Q7.5 18 10.5 11.5Q18 23.5 25.5 11.5Q28.5 18 32 22" stroke="#fb923c" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M14 18V25M18 19.5V25M22 18V25" stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.8" />
            </svg>
            <span>Bridge Index</span>
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            <NavLink to="/" end>Atlas</NavLink>
            <NavLink to="/bridges/">Bridges</NavLink>
            <NavLink to="/lists/">Top 10 Lists</NavLink>
            <NavLink to="/compare/">Compare</NavLink>
            <NavLink to="/about/">About</NavLink>
          </nav>
        </div>
      </header>
      <main className="main-content">{children}</main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="muted">
            Bridge Index &middot; Open-data atlas of 100 iconic world bridges &middot; Part of the{' '}
            <a href="https://mainindex.fun">mainindex.fun</a> network
          </p>
          <div className="footer-links">
            <Link to="/lists/">Top 10 Lists</Link>
            <Link to="/about/">About</Link>
            <Link to="/contact/">Contact</Link>
            <Link to="/privacy/">Privacy</Link>
            <Link to="/terms/">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

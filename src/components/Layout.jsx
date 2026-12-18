import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NAV_LINKS = [
  ['Home', '/'],
  ['About', '/about'],
  ['Plans', '/plans'],
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-mark">↗</span> Fit<span>Zone</span>
        </Link>

        <button
          type="button"
          className="menu-btn"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {NAV_LINKS.map(([label, path]) => (
            <li key={path}>
              <NavLink to={path} end={path === '/'} onClick={closeMenu}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div>
          <span className="logo">
            <span className="logo-mark">↗</span> Fit<span>Zone</span>
          </span>
          <p>Stronger · Fitter · Healthier</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>Made by Mayank Singla &amp; Hj Singh</span>
        <span>Built for your next level.</span>
      </div>
    </footer>
  );
}

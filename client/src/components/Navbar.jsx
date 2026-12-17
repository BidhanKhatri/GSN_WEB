import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { GraduationCap, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Study in Japan', to: '/study-in-japan' },
  { label: 'JLPT N5 Classes', to: '/jlpt-n5' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-150 ${
      isActive
        ? 'text-brand-accent'
        : 'text-brand-ink hover:text-brand-primary-light'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-brand-white/95 backdrop-blur">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary text-brand-white shadow-sm">
            <GraduationCap className="h-6 w-6" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-brand-primary sm:text-lg">
              Global Study Network
            </span>
            <span className="block text-xs font-medium text-brand-muted">
              Pvt. Ltd. &bull; Kathmandu
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-brand-white shadow-sm transition-colors hover:bg-brand-primary-dark"
          >
            Free Counseling
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-brand-primary hover:bg-brand-surface md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-brand-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-brand-surface text-brand-accent'
                      : 'text-brand-ink hover:bg-brand-surface'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 rounded-lg bg-brand-primary px-4 py-2.5 text-center text-sm font-semibold text-brand-white hover:bg-brand-primary-dark"
            >
              Book Free Counseling
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

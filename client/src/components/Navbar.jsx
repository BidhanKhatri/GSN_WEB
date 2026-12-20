import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CalendarDays,
  FileText,
  GraduationCap,
  Home,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { siteMedia } from '../config/siteMedia.js';

const navLinks = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Study in Japan', to: '/study-in-japan', icon: GraduationCap },
  { label: 'JLPT N5 Classes', to: '/jlpt-n5', icon: BookOpen },
  { label: 'Guides', to: '/blog', icon: FileText },
  { label: 'Contact', to: '/contact', icon: Mail },
];

const topBarSocialLinks = [
  {
    label: 'WhatsApp',
    href: 'https://wa.me/9779744462547',
    path: 'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.82 14.01c-.25.7-1.43 1.34-1.97 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.28-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.08.15.13.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.17-.2.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.12.08.72-.17 1.41Z',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61597130534168',
    path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/nglobalstudy/',
    path: 'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm0 2A2.5 2.5 0 0 0 5 7.5v9A2.5 2.5 0 0 0 7.5 19h9a2.5 2.5 0 0 0 2.5-2.5v-9A2.5 2.5 0 0 0 16.5 5h-9Zm4.5 2.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm4.75-2.75a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z',
  },
];

const quickRoutes = [
  { label: 'Study in Japan (July & Oct 2027)', to: '/study-in-japan' },
  { label: 'JLPT N5 Language Classes', to: '/jlpt-n5' },
  { label: 'Book Free Counseling Appointment', to: '/appointments' },
  { label: 'Study Guides & Blog', to: '/blog' },
  { label: 'Kathmandu Office Contact', to: '/contact' },
];

/**
 * Modern 3-Column Editorial Header inspired by the reference layout:
 * - Left: Primary nav links (Home, Study in Japan, JLPT N5 Classes, Guides, Contact)
 * - Center: GSN_LOGO.jpeg locked at dead-center via CSS Grid (1fr auto 1fr)
 * - Right: Quick-search icon, Kathmandu office pill, and signature double-pill CTA
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [showTopBar, setShowTopBar] = useState(true);
  const searchBoxRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const showTopBarRef = useRef(true);
  const navigate = useNavigate();

  // Show top contact utility bar at top of page & when scrolling up; hide smoothly when scrolling down
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    lastScrollYRef.current = window.scrollY;
    let rafId = 0;

    const setVisible = (next) => {
      if (showTopBarRef.current !== next) {
        showTopBarRef.current = next;
        setShowTopBar(next);
      }
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - lastScrollYRef.current;

        if (currentY <= 12) {
          setVisible(true);
          lastScrollYRef.current = currentY;
          return;
        }

        // Ignore tiny trackpad jitter (< 10px) to prevent flicker in Safari momentum scroll
        if (Math.abs(delta) < 10) return;

        if (delta > 0 && currentY > 48) {
          setVisible(false);
        } else if (delta < 0) {
          setVisible(true);
        }

        lastScrollYRef.current = currentY;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close search popover on outside click or Escape key
  useEffect(() => {
    if (!searchOpen) return undefined;

    const handleClickOutside = (event) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [searchOpen]);

  const filteredRoutes = quickRoutes.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const linkClass = ({ isActive }) =>
    `group relative inline-flex items-center gap-1.5 py-1 whitespace-nowrap text-[13px] xl:text-sm transition-colors duration-200 after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2.5px] after:origin-left after:rounded-full after:bg-brand-panel after:transition-transform after:duration-300 after:ease-out ${
      isActive
        ? 'font-semibold text-brand-ink after:scale-x-100'
        : 'font-medium text-brand-ink/70 hover:text-brand-ink after:scale-x-0 hover:after:scale-x-100'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/75 bg-brand-surface/98 [transform:translateZ(0)]">
      {/* Scroll-Aware Top Contact Utility Bar (Visible at top & on scroll-up; collapses cleanly on scroll-down) */}
      <div
        aria-hidden={!showTopBar}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
          showTopBar ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-b border-zinc-200/80 bg-brand-white text-brand-ink">
            <div className="flex w-full items-stretch justify-between">
              {/* Left White Strip: Email, Address & Phone Numbers */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 py-2 pr-4 pl-4 text-xs sm:pl-6 lg:gap-x-7 lg:pl-10">
                <a
                  href="mailto:info@globalstudynetwork.edu.np"
                  tabIndex={showTopBar ? 0 : -1}
                  className="inline-flex items-center gap-2 font-normal text-brand-ink transition-colors hover:text-brand-accent-text"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 fill-brand-ink text-brand-white" />
                  <span>info@globalstudynetwork.edu.np</span>
                </a>

                <span className="hidden items-center gap-1.5 font-normal text-brand-ink md:inline-flex">
                  <MapPin className="h-3.5 w-3.5 shrink-0 fill-brand-ink text-brand-white" />
                  <span>Putalisadak, Kathmandu 44600, Nepal</span>
                </span>

                <span className="hidden items-center gap-1.5 font-normal text-brand-ink sm:inline-flex">
                  <Phone className="h-3.5 w-3.5 shrink-0 fill-brand-ink text-brand-ink" />
                  <a
                    href="tel:+9779744462547"
                    tabIndex={showTopBar ? 0 : -1}
                    className="transition-colors hover:text-brand-accent-text"
                  >
                    9744462547
                  </a>
                  <span aria-hidden="true" className="text-brand-ink/45">
                    ,
                  </span>
                  <a
                    href="tel:+97715315636"
                    tabIndex={showTopBar ? 0 : -1}
                    className="transition-colors hover:text-brand-accent-text"
                  >
                    +977 15315636
                  </a>
                </span>
              </div>

              {/* Right Slanted #C7D936 Ribbon: About, FAQs, Contact | Circular Social Icons */}
              <div
                style={{
                  clipPath: 'polygon(18px 0%, 100% 0%, 100% 100%, 0% 100%)',
                }}
                className="flex shrink-0 items-center gap-4 bg-brand-panel py-2 pr-4 pl-9 text-xs text-brand-ink sm:gap-5 sm:pr-6 sm:pl-11 lg:pr-10 lg:pl-14"
              >
                <div className="hidden items-center gap-5 sm:flex">
                  <Link
                    to="/study-in-japan"
                    tabIndex={showTopBar ? 0 : -1}
                    className="font-semibold text-brand-ink transition-opacity hover:opacity-70"
                  >
                    About
                  </Link>
                  <Link
                    to="/blog"
                    tabIndex={showTopBar ? 0 : -1}
                    className="font-semibold text-brand-ink transition-opacity hover:opacity-70"
                  >
                    FAQs
                  </Link>
                  <Link
                    to="/contact"
                    tabIndex={showTopBar ? 0 : -1}
                    className="font-semibold text-brand-ink transition-opacity hover:opacity-70"
                  >
                    Contact
                  </Link>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden h-4 w-px bg-brand-ink/25 sm:block"
                />

                <div className="flex items-center gap-2">
                  {topBarSocialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      tabIndex={showTopBar ? 0 : -1}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-brand-ink/35 text-brand-ink transition-colors hover:border-brand-ink hover:bg-brand-ink hover:text-brand-panel"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-3 w-3 fill-current"
                      >
                        <path d={social.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav
        aria-label="Primary Navigation"
        className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-10"
      >
        {/* LEFT ZONE: Desktop Nav Links / Mobile Menu Toggle */}
        <div className="flex items-center justify-start">
          {/* Desktop Links */}
          <div className="hidden items-center gap-4 lg:flex xl:gap-5">
            {navLinks.map(({ label, to, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 ${
                        isActive
                          ? 'text-brand-accent-text'
                          : 'text-brand-ink/55 group-hover:text-brand-ink'
                      }`}
                    />
                    <span>{label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Mobile Hamburger Button (44px touch target) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200/80 bg-brand-white text-brand-ink shadow-xs transition-colors hover:bg-zinc-100 lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* CENTER ZONE: GSN_LOGO.jpeg locked cleanly at dead-center (scaled without expanding navbar height) */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex h-11 items-center justify-center justify-self-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 sm:h-12 lg:h-14"
          aria-label="Global Study Network Pvt. Ltd. — Home"
        >
          <img
            src={siteMedia.brand.logo.src}
            alt={siteMedia.brand.logo.alt}
            width={480}
            height={240}
            decoding="async"
            className="h-full w-auto origin-center scale-[1.28] object-contain mix-blend-multiply sm:scale-[1.32] lg:scale-[1.36]"
          />
        </Link>

        {/* RIGHT ZONE: Reference-style Minimal Utility Cluster */}
        <div className="flex items-center justify-end gap-2 sm:gap-2.5">
          {/* Quick-Search Icon Button & Popover */}
          <div ref={searchBoxRef} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-expanded={searchOpen}
              aria-label="Quick search pages"
              className="flex h-9 w-9 items-center justify-center rounded-full text-brand-ink/80 transition-colors hover:bg-zinc-200/70 hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            {searchOpen && (
              <div className="absolute right-0 mt-2.5 w-72 rounded-2xl border border-zinc-200 bg-brand-white p-3 shadow-xl shadow-brand-ink/10">
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search Japan intakes, JLPT N5..."
                  className="w-full rounded-xl border border-zinc-200 bg-brand-surface px-3 py-2 text-xs text-brand-ink placeholder:text-brand-muted focus:border-brand-ink focus:outline-none"
                />
                <ul className="mt-2 space-y-1">
                  {filteredRoutes.length > 0 ? (
                    filteredRoutes.map((item) => (
                      <li key={item.to}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery('');
                            navigate(item.to);
                          }}
                          className="w-full rounded-lg px-2.5 py-2 text-left text-xs font-medium text-brand-ink transition-colors hover:bg-brand-panel/35"
                        >
                          {item.label}
                        </button>
                      </li>
                    ))
                  ) : (
                    <li className="px-2.5 py-2 text-xs text-brand-muted">
                      No matching pages found.
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>

          {/* Office Location Mini-Pill (mirrors reference circular bordered badge) */}
          <Link
            to="/contact"
            title="Putalisadak-28, Adwait Marg, Kathmandu"
            className="hidden items-center gap-1.5 rounded-full border border-zinc-300/90 bg-brand-white py-1 pl-1 pr-3 text-xs font-medium text-brand-ink shadow-2xs transition-colors hover:border-brand-ink xl:inline-flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-ink text-brand-panel">
              <MapPin className="h-3.5 w-3.5" />
            </span>
            <span>Putalisadak</span>
          </Link>

          {/* Signature Reference-Style Outlined Double-Pill CTA */}
          <Link
            to="/appointments"
            className="group inline-flex items-center gap-2 rounded-full border border-zinc-300/90 bg-brand-white py-1 pl-1 pr-3.5 text-xs font-semibold text-brand-ink shadow-2xs transition-all duration-200 hover:border-brand-ink hover:bg-brand-ink hover:text-brand-white sm:pr-4 sm:text-[13px]"
          >
            <span className="flex h-7 w-9 items-center justify-center rounded-full bg-brand-panel text-brand-ink transition-colors group-hover:bg-brand-panel group-hover:text-brand-ink">
              <CalendarDays className="h-3.5 w-3.5" />
            </span>
            <span className="hidden sm:inline">Book Counseling</span>
            <span className="sm:hidden">Book</span>
          </Link>
        </div>
      </nav>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-200 bg-brand-white px-5 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center gap-2.5 rounded-xl px-3.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-brand-panel/35 font-bold text-brand-ink'
                      : 'font-medium text-brand-ink hover:bg-brand-surface'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0 text-brand-ink/75" />
                <span>{label}</span>
              </NavLink>
            ))}
            <Link
              to="/appointments"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-panel px-4 text-sm font-bold text-brand-ink transition-colors hover:bg-brand-panel-hover"
            >
              <CalendarDays className="h-4 w-4" />
              Book Counseling Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

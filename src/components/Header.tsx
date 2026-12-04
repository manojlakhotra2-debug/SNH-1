import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, ChevronRight } from 'lucide-react';
import { SITE } from '@/lib/site';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/doctors', label: 'Our Doctors' },
  { to: '/services', label: 'Medical Services' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/maternity', label: "Maternity & Women's Care" },
  { to: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="hidden bg-navy-900 text-white/85 lg:block">
        <div className="container-x flex h-10 items-center justify-between text-[13px]">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              {SITE.addressShort}, Punjab
            </span>
            <span className="inline-flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-gold-400" />
              <a href={SITE.phonePrimaryHref} className="hover:text-white">
                {SITE.phonePrimary}
              </a>
              <span className="text-white/40">|</span>
              <a href={SITE.phoneSecondaryHref} className="hover:text-white">
                {SITE.phoneSecondary}
              </a>
            </span>
          </div>
          <span className="inline-flex items-center gap-2 tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Emergency &amp; Indoor Care — Open 24 × 7
          </span>
        </div>
      </div>

      {/* Main navigation */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-navy-100 bg-white/95 shadow-card backdrop-blur'
            : 'border-transparent bg-white'
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" aria-label={SITE.name}>
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-hero-navy shadow-card">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                <path
                  d="M12 21s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.6 4.5 4.5 0 0 1 19.5 11c0 5.4-7.5 10-7.5 10Z"
                  fill="#e3b458"
                  opacity="0.9"
                />
                <path d="M10.5 9h3v2h2v3h-2v2h-3v-2h-2V11h2V9Z" fill="#142B45" />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-lg font-semibold text-navy-900 sm:text-xl">
                Singla Nursing Home
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-brand-600">
                Ludhiana, Punjab
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.slice(0, 6).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? 'text-brand-600'
                      : 'text-navy-800 hover:text-brand-600'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-navy-900 text-white'
                    : 'bg-brand-600 text-white hover:bg-brand-700 shadow-sm hover:shadow-card'
                }`
              }
            >
              Book Appointment
              <ChevronRight className="h-4 w-4" />
            </NavLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-navy-100 text-navy-900 xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-white transition-all duration-300 xl:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav className="container-x flex flex-col py-6">
          {NAV_LINKS.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center justify-between border-b border-navy-100 py-4 text-base font-medium ${
                  isActive ? 'text-brand-600' : 'text-navy-900'
                }`
              }
            >
              {link.label}
              <ChevronRight className="h-4 w-4 text-navy-300" />
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="btn-primary mt-6 w-full"
            onClick={() => setOpen(false)}
          >
            Book an Appointment
          </Link>
          <div className="mt-6 rounded-xl bg-navy-50 p-5 text-sm text-navy-800">
            <p className="font-semibold">Call us directly</p>
            <a href={SITE.phonePrimaryHref} className="mt-1 block text-brand-600">
              {SITE.phonePrimary}
            </a>
            <a href={SITE.phoneSecondaryHref} className="block text-brand-600">
              {SITE.phoneSecondary}
            </a>
            <p className="mt-3 text-navy-600">{SITE.addressLines.join(', ')}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}

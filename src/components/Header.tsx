import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Services & Pricing', path: '/services' },
  { label: 'Service Areas', path: '/service-areas' },
  { label: 'Contact', path: '/contact' },
];

export function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setIsMobileOpen(false), [pathname, hash]);
  const quoteClass = 'rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600';
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand-dark/95 shadow-lg backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="NKP Cleaners Home">
            <img src="/nkp.jpg" alt="NKP Cleaners Logo" className="h-10 w-10 rounded-lg object-cover md:h-12 md:w-12" />
            <div className="hidden sm:block">
              <span className="block font-heading text-lg font-bold leading-tight text-white">NKP Cleaners</span>
              <span className="text-[10px] uppercase tracking-wider text-brand-primary-light">Shine Beyond the Surface</span>
            </div>
          </Link>
          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map(({ label, path }) => (
              <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-brand-primary/10 text-brand-primary-light' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`
              }>{label}</NavLink>
            ))}
            <Link to="/contact" className={`ml-3 ${quoteClass}`}>Request a quote</Link>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileOpen((open) => !open)}
            className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
        <div id="mobile-navigation" hidden={!isMobileOpen} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] space-y-1 overflow-y-auto overscroll-contain border-t border-white/10 bg-brand-dark px-4 py-3 md:max-h-[calc(100dvh-5rem)] lg:hidden">
          {navigation.map(({ label, path }) => (
            <NavLink key={path} to={path === '/services' ? '/services#service-list' : path} end={path === '/'} onClick={() => setIsMobileOpen(false)} className={({ isActive }) =>
              `block rounded-lg px-4 py-3 text-sm font-medium ${isActive ? 'bg-brand-primary/10 text-brand-primary-light' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`
            }>{label}</NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

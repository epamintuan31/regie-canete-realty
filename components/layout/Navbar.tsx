'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Heart, Home, Building2, Images, PhoneCall } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFavorites } from '@/hooks/useFavorites';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/properties', label: 'Properties', icon: Building2 },
  { href: '/gallery', label: 'Gallery', icon: Images },
  { href: '/contact', label: 'Contact', icon: PhoneCall },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { favorites } = useFavorites();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || !isHome
          ? 'glass shadow-sm border-b border-white/50'
          : 'bg-transparent'
      )}
      style={{ height: 'var(--nav-height)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center shadow-brand">
            <span className="text-white font-heading font-bold text-lg">R</span>
          </div>
          <div className="hidden sm:block">
            <div
              className={cn(
                'font-heading font-bold text-xl leading-none transition-colors',
                scrolled || !isHome ? 'text-brand-700' : 'text-white'
              )}
            >
              Regie Cañete
            </div>
            <div
              className={cn(
                'text-xs font-medium tracking-widest uppercase transition-colors',
                scrolled || !isHome ? 'text-neutral-500' : 'text-white/70'
              )}
            >
              Real Estate
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                pathname === href
                  ? scrolled || !isHome
                    ? 'bg-brand-50 text-brand-700'
                    : 'bg-white/20 text-white'
                  : scrolled || !isHome
                  ? 'text-neutral-600 hover:text-brand-700 hover:bg-neutral-50'
                  : 'text-white/85 hover:text-white hover:bg-white/15'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/favorites"
            className={cn(
              'relative p-2.5 rounded-xl transition-all duration-200',
              scrolled || !isHome
                ? 'text-neutral-600 hover:text-brand-600 hover:bg-brand-50'
                : 'text-white/85 hover:text-white hover:bg-white/15'
            )}
            aria-label="Favorites"
          >
            <Heart size={20} />
            {favorites.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {favorites.length > 9 ? '9+' : favorites.length}
              </span>
            )}
          </Link>

          <Link
            href="/properties"
            className={cn(
              'hidden sm:flex btn-primary text-sm py-2.5 px-5',
              !scrolled && isHome && 'bg-white text-brand-700 hover:bg-neutral-50 shadow-none'
            )}
          >
            View Listings
          </Link>

          {/* Mobile menu */}
          <button
            onClick={() => setOpen(!open)}
            className={cn(
              'md:hidden p-2.5 rounded-xl transition-colors',
              scrolled || !isHome
                ? 'text-neutral-600 hover:bg-neutral-100'
                : 'text-white hover:bg-white/15'
            )}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden glass border-t border-white/30 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                  pathname === href
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-neutral-700 hover:bg-neutral-50'
                )}
              >
                <Icon size={18} />
                {label}
              </Link>
            ))}
            <Link
              href="/favorites"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
            >
              <Heart size={18} />
              Saved Properties
              {favorites.length > 0 && (
                <span className="ml-auto bg-rose-100 text-rose-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                  {favorites.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

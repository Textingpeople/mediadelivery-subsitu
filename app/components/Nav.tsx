'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { colors } from '@/lib/siteConfig';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-shadow ${scrolled ? 'shadow-md' : ''}`}
      style={{ backgroundColor: '#FFFFFF', borderBottom: `1px solid ${colors.border}` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Logo height={40} />

          <div className="hidden md:flex items-center space-x-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-md text-sm font-medium hover:text-[#1D4ED8] transition-colors"
                style={{ color: colors.text }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/signup"
              className="ml-2 px-5 py-2.5 rounded-md text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors"
            >
              Get Started
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-md"
            style={{ color: colors.primary }}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="md:hidden px-4 pb-4 pt-2 space-y-1"
          style={{ backgroundColor: '#FFFFFF', borderTop: `1px solid ${colors.border}` }}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-3 rounded-md text-base font-medium hover:text-[#1D4ED8]"
              style={{ color: colors.text }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/signup"
            onClick={() => setOpen(false)}
            className="block text-center mt-2 px-5 py-3 rounded-md text-base font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors"
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}

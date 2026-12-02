import Link from 'next/link';
import Logo from './Logo';
import { siteConfig, colors, disclaimer } from '@/lib/siteConfig';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/signup', label: 'Get Started' },
];

const legalLinks = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/sms-policy', label: 'SMS Policy' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: '#FFFFFF',
        borderTop: `1px solid ${colors.border}`,
        color: colors.text,
      }}
    >
      <div style={{ height: 4, backgroundColor: colors.accent }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Logo height={40} />
            <p className="mt-3 text-sm" style={{ color: colors.muted }}>
              Recognition and engagement for modern teams.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ color: colors.primary }}>Contact</h4>
            <p className="text-sm" style={{ color: colors.text }}>
              {siteConfig.addressLine1}<br />
              {siteConfig.addressLine2}
            </p>
            <p className="text-sm mt-2">
              <a href={siteConfig.phoneHref} className="hover:text-[#1D4ED8]" style={{ color: colors.text }}>
                {siteConfig.phoneDisplay}
              </a>
            </p>
            <p className="text-sm mt-1">
              <a href={`mailto:${siteConfig.email}`} className="hover:text-[#1D4ED8]" style={{ color: colors.text }}>
                {siteConfig.email}
              </a>
            </p>
            <p className="text-sm mt-2" style={{ color: colors.text }}>{siteConfig.hours}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ color: colors.primary }}>Links</h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#1D4ED8]" style={{ color: colors.text }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ color: colors.primary }}>Legal</h4>
            <ul className="space-y-2 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#1D4ED8]" style={{ color: colors.text }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${colors.border}` }}>
          <p className="text-xs leading-relaxed" style={{ color: colors.muted }}>{disclaimer}</p>
          <p className="text-sm mt-4" style={{ color: colors.muted }}>
            &copy; {year} {siteConfig.dba}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import type { ReactNode } from 'react';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';
import { siteConfig, disclaimer } from '@/lib/siteConfig';

type LegalLayoutProps = {
  title: string;
  updated: string;
  children: ReactNode;
};

export function LegalLayout({ title, updated, children }: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      <section className="bg-[#DBEAFE] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-[#1E3A8A] mb-4">{title}</h1>
          <p className="text-lg text-[#1F2937]">Last Updated: {updated}</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-none">{children}</div>
      </section>

      <Footer />
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl font-bold text-[#1E3A8A] mt-10 mb-4">{children}</h2>;
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="text-xl font-semibold text-[#1E3A8A] mt-6 mb-3">{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-[#1F2937] leading-relaxed mb-6">{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 text-[#1F2937] leading-relaxed mb-6 space-y-2">{children}</ul>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const cls = 'text-[#1D4ED8] hover:text-[#1E40AF] underline font-medium';
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

export function ContactBlock({ showDisclaimer = false }: { showDisclaimer?: boolean }) {
  return (
    <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-6 mb-8 text-[#1F2937]">
      <p className="font-semibold text-[#1E3A8A] mb-2">{siteConfig.dba}</p>
      <p className="mb-2">
        {siteConfig.addressLine1}
        <br />
        {siteConfig.addressLine2}
      </p>
      <p className="mb-2">
        <strong>Phone:</strong> <TextLink href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</TextLink>
      </p>
      <p className="mb-2">
        <strong>Email:</strong> <TextLink href={`mailto:${siteConfig.email}`}>{siteConfig.email}</TextLink>
      </p>
      <p className="mb-2">
        <strong>Hours:</strong> {siteConfig.hours}
      </p>
      <p>
        <strong>Website:</strong> <TextLink href={siteConfig.url}>{siteConfig.url}</TextLink>
      </p>
      {showDisclaimer && (
        <p className="text-xs text-[#64748B] leading-relaxed mt-5 pt-5 border-t border-[#E2E8F0]">{disclaimer}</p>
      )}
    </div>
  );
}

import Link from 'next/link';
import { Shield, Target, Users, TrendingUp, Award, BarChart3, Building2 } from 'lucide-react';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';
import { siteConfig, disclaimer } from '@/lib/siteConfig';

const principles = [
  {
    icon: Target,
    title: 'Recognition That Is Genuine',
    desc: 'Every feature is built to make appreciation simple, frequent and sincere.',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    desc: 'Employee data is handled with care. We never sell employee data to third parties.',
  },
  {
    icon: TrendingUp,
    title: 'Built to Grow With You',
    desc: 'Start with simple shoutouts and add badges, milestones and nominations as your culture grows.',
  },
];

const reasons = [
  {
    icon: Award,
    title: 'Flexible Recognition',
    desc: 'Shoutouts, badges, milestones and nominations — build the program that fits your culture.',
  },
  {
    icon: BarChart3,
    title: 'Engagement Analytics',
    desc: 'See participation trends by team and understand where recognition is happening.',
  },
  {
    icon: Users,
    title: 'Easy Rollout',
    desc: 'Employees join with a Company ID — no complicated setup.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Hero Section */}
      <section className="bg-[#DBEAFE] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold text-[#1E3A8A] mb-6">About Subsitu</h1>
            <p className="text-xl text-[#1F2937] max-w-3xl mx-auto">
              Subsitu is an employee recognition and engagement platform that helps employers celebrate their people every day.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#1E3A8A] mb-6">Our Mission</h2>
            <p className="text-lg text-[#1F2937]">
              We built Subsitu because great work too often goes unnoticed. Our platform makes recognition simple, frequent and genuine — so people feel valued every day, not just at annual reviews.
            </p>
          </div>
          <div className="bg-[#F8FAFC] rounded-2xl p-8 border border-[#E2E8F0]">
            <div className="space-y-6">
              {principles.map((p) => (
                <div key={p.title} className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#DBEAFE] rounded-full flex items-center justify-center">
                      <p.icon className="w-6 h-6 text-[#1D4ED8]" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-[#1E3A8A] mb-1">{p.title}</h3>
                    <p className="text-[#1F2937]">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-[#DBEAFE] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1E3A8A] mb-4">Why Companies Choose Subsitu</h2>
            <p className="text-xl text-[#1F2937]">
              Simple tools for teams that want recognition to be part of everyday work
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reasons.map((r) => (
              <div key={r.title} className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <r.icon className="w-8 h-8 text-[#1D4ED8]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1E3A8A] mb-2">{r.title}</h3>
                <p className="text-[#1F2937]">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-8">
          <div className="flex items-start">
            <div className="w-12 h-12 bg-[#DBEAFE] rounded-full flex items-center justify-center flex-shrink-0 mr-5">
              <Building2 className="w-6 h-6 text-[#1D4ED8]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#1E3A8A] mb-3">Our Company</h2>
              <p className="text-[#1F2937] mb-4">
                Subsitu is operated by {siteConfig.legalName}.
              </p>
              <p className="text-[#1F2937] leading-relaxed">
                {siteConfig.addressLine1}<br />
                {siteConfig.addressLine2}
              </p>
              <p className="text-[#1F2937] mt-3">
                <a href={siteConfig.phoneHref} className="hover:text-[#1D4ED8]">{siteConfig.phoneDisplay}</a>
              </p>
              <p className="text-[#1F2937] mt-1">
                <a href={`mailto:${siteConfig.email}`} className="hover:text-[#1D4ED8]">{siteConfig.email}</a>
              </p>
              <p className="text-[#1F2937] mt-1">{siteConfig.hours}</p>
            </div>
          </div>
          <p className="text-xs text-[#64748B] leading-relaxed mt-6 pt-6 border-t border-[#E2E8F0]">{disclaimer}</p>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20"
        style={{ background: 'linear-gradient(135deg, #2563EB 0%, #1E3A8A 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Build a Culture People Love?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join companies using Subsitu to recognize and celebrate their people.
          </p>
          <Link
            href="/signup"
            className="inline-block px-8 py-4 bg-white text-[#1E3A8A] text-lg font-semibold rounded-lg hover:bg-[#DBEAFE] transition-colors shadow-lg"
          >
            Get Started
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

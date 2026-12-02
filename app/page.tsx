import Link from 'next/link';
import {
  Award,
  BarChart3,
  Bell,
  CalendarHeart,
  CheckCircle,
  Heart,
  MessageSquareHeart,
  Star,
  Trophy,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';

const benefitTiles = [
  { icon: Zap, title: 'Recognize in seconds' },
  { icon: CalendarHeart, title: 'Celebrate every milestone' },
  { icon: BarChart3, title: 'See engagement at a glance' },
];

const features = [
  {
    icon: MessageSquareHeart,
    title: 'Peer Shoutouts',
    desc: 'Anyone can thank a teammate in seconds, with a note the whole team can see.',
  },
  {
    icon: CalendarHeart,
    title: 'Milestones & Celebrations',
    desc: 'Birthdays, work anniversaries and project wins are celebrated automatically.',
  },
  {
    icon: Award,
    title: 'Badges',
    desc: 'Managers and peers award badges for values like teamwork, ownership and customer care. Badges are recognition only — no cash value.',
  },
  {
    icon: Trophy,
    title: 'Monthly Nominations',
    desc: 'Run team nominations and spotlight the people who made a difference.',
  },
  {
    icon: BarChart3,
    title: 'Engagement Insights',
    desc: 'See participation trends by team so you know where recognition is happening.',
  },
  {
    icon: Bell,
    title: 'Email & Text Alerts',
    desc: "Employees can choose to get a heads-up when they're recognized. Text alerts are optional.",
  },
];

const steps = [
  { title: 'Set up your workspace', desc: 'Add your teams and choose your recognition values.' },
  { title: 'Invite your people', desc: 'Employees join with your Company ID.' },
  { title: 'Recognize every day', desc: 'Shoutouts, badges and milestones flow into a shared feed.' },
  { title: 'Watch culture grow', desc: 'Track participation and celebrate wins together.' },
];

const feedItems = [
  {
    icon: MessageSquareHeart,
    title: 'Shoutout',
    desc: '\u201CThanks for jumping in on the launch checklist!\u201D \u2014 from your teammate',
  },
  { icon: Award, title: 'Badge earned', desc: 'Customer Care' },
  { icon: CalendarHeart, title: 'Work anniversary', desc: '2 years with the team' },
  { icon: Trophy, title: 'Nominated', desc: 'Team Spotlight for March' },
];

const workplaces = [
  {
    title: 'Small & Mid-Size Teams',
    desc: 'Build a strong culture from day one. Recognize wins, celebrate milestones, and keep your team connected as you grow.',
    bullets: ['Peer shoutouts', 'Milestone celebrations', 'Easy onboarding with a Company ID'],
    featured: false,
  },
  {
    title: 'Corporate & Enterprise',
    desc: 'Encourage recognition across departments, locations, and remote teams with one platform that scales.',
    bullets: ['Multi-department support', 'Manager-led recognition', 'Engagement insights'],
    featured: true,
  },
  {
    title: 'Remote & Hybrid Teams',
    desc: 'Keep distributed teams connected. Bridge the gap between remote and in-office employees with digital recognition.',
    bullets: ['Virtual shoutouts & badges', 'Optional email & SMS alerts', 'A shared recognition feed'],
    featured: false,
  },
];

const employeeLove = [
  {
    icon: CheckCircle,
    title: 'Instant Recognition',
    desc: 'Get recognized the moment you achieve something great — no waiting for annual reviews.',
  },
  {
    icon: Users,
    title: 'Team Connection',
    desc: 'Celebrate wins together. Peer recognition builds stronger bonds and a more supportive culture.',
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    desc: 'Build a recognition history that shows your impact over time.',
  },
  {
    icon: Heart,
    title: 'Celebrate Milestones',
    desc: 'Never miss a birthday or work anniversary again.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Nav />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <div className="inline-flex items-center bg-[#DBEAFE] text-[#1E3A8A] px-4 py-2 rounded-full text-sm font-semibold mb-8">
            <Star className="w-4 h-4 mr-2 text-[#1D4ED8]" />
            Employee Recognition Platform
          </div>
          <h1 className="text-5xl font-extrabold text-[#1E3A8A] sm:text-6xl md:text-7xl leading-tight">
            Recognition that people
            <span className="block text-[#1D4ED8]">actually feel.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-[#1F2937]">
            Subsitu makes it easy for coworkers and managers to celebrate great work — peer shoutouts, milestone moments and team badges, all in one place your people will actually use.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/signup"
              className="px-8 py-4 bg-[#1D4ED8] text-white text-lg font-semibold rounded-lg hover:bg-[#1E40AF] transition-colors shadow-md"
            >
              Get Started
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-[#1E3A8A] text-lg font-semibold rounded-lg hover:bg-[#DBEAFE] transition-colors border-2 border-[#1E3A8A]"
            >
              Talk to Us
            </Link>
          </div>
        </div>
      </section>

      {/* Benefit Tiles */}
      <section className="bg-white border-y border-[#E2E8F0] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {benefitTiles.map((tile) => (
              <div
                key={tile.title}
                className="flex items-center justify-center gap-4 bg-[#DBEAFE] rounded-xl px-6 py-8 border border-[#E2E8F0]"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <tile.icon className="w-6 h-6 text-[#1D4ED8]" />
                </div>
                <p className="text-lg font-semibold text-[#1E3A8A]">{tile.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1E3A8A]">One Platform. Every Tool You Need.</h2>
          <p className="mt-4 text-xl text-[#64748B]">
            Built for teams that want to recognize and celebrate their people every day
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-[#E2E8F0]"
            >
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 bg-[#DBEAFE] rounded-full flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-[#1D4ED8]" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-[#1E3A8A] text-center mb-3">{feature.title}</h3>
              <p className="text-[#1F2937] text-center">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-[#DBEAFE] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1E3A8A]">How Employee Engagement Works</h2>
            <p className="mt-4 text-xl text-[#1F2937]">Get your team started in minutes, not months</p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              {steps.map((step, i) => (
                <div key={step.title} className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#1D4ED8] rounded-full flex items-center justify-center font-bold text-white text-lg mr-6">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#1E3A8A] mb-2">{step.title}</h3>
                    <p className="text-lg text-[#1F2937] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recognition Feed dashboard card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-[#E2E8F0]">
              <div className="bg-[#1E3A8A] text-white px-6 py-4 flex items-center justify-between">
                <p className="font-semibold text-lg">Recognition Feed</p>
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" aria-hidden="true"></span>
              </div>
              <div className="p-6 space-y-4">
                {feedItems.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl border border-[#E2E8F0] p-4"
                  >
                    <div className="w-11 h-11 bg-[#DBEAFE] rounded-full flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-[#1D4ED8]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#1E3A8A]">{item.title}</p>
                      <p className="text-[#1F2937] text-sm mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1E3A8A]">Built for Every Workplace</h2>
          <p className="mt-4 text-xl text-[#64748B]">
            Whether you&apos;re a startup or an enterprise, recognition scales with you
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {workplaces.map((w) => (
            <div
              key={w.title}
              className={
                w.featured
                  ? 'border-2 border-[#1D4ED8] rounded-xl p-8 bg-[#DBEAFE]'
                  : 'border-2 border-[#E2E8F0] bg-white rounded-xl p-8 hover:border-[#1D4ED8] transition-colors'
              }
            >
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-4">{w.title}</h3>
              <p className="text-[#1F2937] mb-6">{w.desc}</p>
              <ul className="space-y-2 text-[#1F2937]">
                {w.bullets.map((b) => (
                  <li key={b} className="flex items-center">
                    <span className="w-2 h-2 bg-[#F59E0B] rounded-full mr-3 flex-shrink-0"></span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-[#DBEAFE] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1E3A8A]">Why Employees Love Subsitu</h2>
            <p className="mt-4 text-xl text-[#1F2937]">Recognition that feels personal</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {employeeLove.map((item) => (
              <div key={item.title} className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-[#1D4ED8]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1E3A8A] mb-2">{item.title}</h3>
                <p className="text-[#1F2937]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div
          className="rounded-2xl shadow-2xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #2563EB 0%, #1E3A8A 100%)' }}
        >
          <div className="px-6 py-16 sm:px-12 sm:py-20 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to build a culture of recognition?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Give your people the recognition they deserve — every day, not just at annual reviews.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/signup"
                className="inline-block px-8 py-4 bg-white text-[#1E3A8A] text-lg font-semibold rounded-lg hover:bg-[#DBEAFE] transition-colors shadow-lg"
              >
                Get Started
              </Link>
              <Link
                href="/contact"
                className="inline-block px-8 py-4 border-2 border-white text-white text-lg font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                Talk to Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';

const VALID_COMPANY_ID = '1234';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const US_PHONE_RE = /^[2-9]\d{2}[2-9]\d{6}$/;

const steps = [
  { num: 1, label: 'Your info' },
  { num: 2, label: 'Preferences' },
];

const inputClass =
  'block w-full px-4 py-3 border border-[#E2E8F0] rounded-lg text-[#1F2937] bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent';
const linkClass = 'underline text-[#1D4ED8] hover:text-[#1E40AF] font-medium';

type Errors = {
  fullName?: string;
  email?: string;
  companyId?: string;
  phone?: string;
  terms?: string;
};

function formatPhone(value: string) {
  let digits = value.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('1')) digits = digits.slice(1);
  digits = digits.slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length < 4) return `(${digits}`;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function isValidPhone(value: string) {
  return US_PHONE_RE.test(value.replace(/\D/g, ''));
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-2 text-sm text-red-700">
      {message}
    </p>
  );
}

function PolicyLinks() {
  return (
    <>
      See our{' '}
      <Link href="/terms" target="_blank" rel="noopener noreferrer" className={linkClass}>
        Terms of Service
      </Link>{' '}
      and{' '}
      <Link href="/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
        Privacy Policy
      </Link>
      .
    </>
  );
}

export default function SignupPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [companyId, setCompanyId] = useState('');
  const [phone, setPhone] = useState('');
  const [smsTransactional, setSmsTransactional] = useState(false);
  const [smsPromo, setSmsPromo] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};

    if (!fullName.trim()) next.fullName = 'Please enter your full name.';

    if (!email.trim()) next.email = 'Please enter your work email.';
    else if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.';

    if (!companyId.trim()) next.companyId = 'Please enter your Company ID.';
    else if (companyId.trim() !== VALID_COMPANY_ID) {
      next.companyId = 'Invalid Company ID. Please check with your HR team and try again.';
    }

    setErrors(next);
    if (Object.keys(next).length === 0) setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};

    if ((smsTransactional || smsPromo) && !isValidPhone(phone)) {
      next.phone = 'Enter a valid mobile number to receive texts.';
    }
    if (!agreeTerms) {
      next.terms = 'Please agree to the Terms of Service and Privacy Policy to continue.';
    }

    setErrors(next);
    if (Object.keys(next).length === 0) setStep(3);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Nav />

      {/* Step indicator */}
      {step < 3 && (
        <div className="max-w-md mx-auto px-4 pt-10">
          <ol className="flex items-center justify-between">
            {steps.map((s, i) => (
              <li key={s.num} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
                      step > s.num
                        ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                        : step === s.num
                        ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                        : 'bg-white border-[#E2E8F0] text-[#64748B]'
                    }`}
                  >
                    {step > s.num ? <CheckCircle className="w-5 h-5" /> : s.num}
                  </div>
                  <span
                    className={`mt-2 text-xs font-medium ${
                      step === s.num ? 'text-[#1E3A8A]' : 'text-[#64748B]'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-3 mb-5 ${step > s.num ? 'bg-[#1D4ED8]' : 'bg-[#E2E8F0]'}`}
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      <section className="max-w-2xl mx-auto px-4 sm:px-6 py-10 pb-20">
        <div className="bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-6 sm:p-10">
          {/* STEP 1 */}
          {step === 1 && (
            <form onSubmit={handleContinue} noValidate className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-[#1E3A8A]">Your info</h1>
                <p className="mt-2 text-[#1F2937]">Tell us who you are and connect to your employer.</p>
              </div>

              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-[#1E3A8A] mb-2">
                  Full name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  aria-invalid={!!errors.fullName}
                  className={inputClass}
                  placeholder="Your full name"
                />
                <FieldError message={errors.fullName} />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#1E3A8A] mb-2">
                  Work email *
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={!!errors.email}
                  className={inputClass}
                  placeholder="you@company.com"
                />
                <FieldError message={errors.email} />
              </div>

              <div>
                <label htmlFor="companyId" className="block text-sm font-medium text-[#1E3A8A] mb-2">
                  Company ID *
                </label>
                <input
                  id="companyId"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={companyId}
                  onChange={(e) => setCompanyId(e.target.value)}
                  aria-invalid={!!errors.companyId}
                  aria-describedby="companyId-help"
                  className={inputClass}
                  placeholder="Enter your Company ID"
                />
                <p id="companyId-help" className="mt-2 text-sm text-[#64748B]">
                  Your Company ID was provided by your employer or HR team.
                </p>
                <FieldError message={errors.companyId} />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-lg text-lg font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors shadow-lg"
              >
                Continue
              </button>
            </form>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-[#1E3A8A]">Notification preferences</h1>
                <p className="mt-2 text-[#1F2937]">
                  Choose how you&apos;d like to hear when you&apos;re recognized. Text messages are optional — you can create your account without them.
                </p>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#1E3A8A] mb-2">
                  Mobile number (only needed for text messages)
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhone(e.target.value));
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  aria-invalid={!!errors.phone}
                  className={inputClass}
                  placeholder="(000) 000-0000"
                />
                <FieldError message={errors.phone} />
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <input
                    id="smsTransactional"
                    type="checkbox"
                    checked={smsTransactional}
                    onChange={(e) => setSmsTransactional(e.target.checked)}
                    className="mt-1 h-4 w-4 flex-shrink-0 rounded accent-[#1D4ED8]"
                  />
                  <label htmlFor="smsTransactional" className="text-sm text-[#1F2937] leading-relaxed">
                    <span className="block font-bold text-[#1E3A8A] mb-1">Transactional Account Notification</span>
                    I agree to receive account notification text messages from Subsitu, such as shoutouts I receive, nomination reminders and account updates, at the mobile number provided. Message frequency varies. Message &amp; data rates may apply. Reply HELP for help or STOP to opt out at any time. Consent is optional and not a condition of purchase. <PolicyLinks />
                  </label>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="smsPromo"
                    type="checkbox"
                    checked={smsPromo}
                    onChange={(e) => setSmsPromo(e.target.checked)}
                    className="mt-1 h-4 w-4 flex-shrink-0 rounded accent-[#1D4ED8]"
                  />
                  <label htmlFor="smsPromo" className="text-sm text-[#1F2937] leading-relaxed">
                    <span className="block font-bold text-[#1E3A8A] mb-1">Promotional Marketing</span>
                    I agree to receive promotional text messages from Subsitu, such as new feature announcements and webinar invitations, at the mobile number provided. Message frequency varies. Message &amp; data rates may apply. Reply HELP for help or STOP to opt out at any time. Consent is optional and not a condition of purchase. <PolicyLinks />
                  </label>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E2E8F0]">
                <div className="flex items-start gap-3">
                  <input
                    id="agreeTerms"
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => {
                      setAgreeTerms(e.target.checked);
                      if (errors.terms) setErrors({ ...errors, terms: undefined });
                    }}
                    aria-invalid={!!errors.terms}
                    className="mt-1 h-4 w-4 flex-shrink-0 rounded accent-[#1D4ED8]"
                  />
                  <label htmlFor="agreeTerms" className="text-sm text-[#1F2937] leading-relaxed">
                    I agree to the Subsitu{' '}
                    <Link href="/terms" target="_blank" rel="noopener noreferrer" className={linkClass}>
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>
                <FieldError message={errors.terms} />
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setErrors({});
                    setStep(1);
                  }}
                  className="sm:flex-1 py-4 px-6 rounded-lg text-lg font-semibold text-[#1E3A8A] bg-white border-2 border-[#1E3A8A] hover:bg-[#DBEAFE] transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="sm:flex-[2] py-4 px-6 rounded-lg text-lg font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors shadow-lg"
                >
                  Create account
                </button>
              </div>
            </form>
          )}

          {/* DONE */}
          {step === 3 && (
            <div className="text-center py-8" role="status">
              <div className="w-20 h-20 bg-[#DBEAFE] rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-[#1D4ED8]" />
              </div>
              <h1 className="text-3xl font-bold text-[#1E3A8A] mb-3">Request received</h1>
              <p className="text-[#1F2937] mb-8">
                Thanks! Your Subsitu account request has been received. Check your email for next steps.
              </p>
              <Link
                href="/"
                className="inline-block px-8 py-3 rounded-lg text-lg font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors"
              >
                Back to home
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

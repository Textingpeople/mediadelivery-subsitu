'use client';

import { useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import { Check } from 'lucide-react';
import Logo from '@/app/components/Logo';

function isAllowedDestination(value: string) {
  if (!/^https?:\/\//i.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function buildRedirectUrl(destination: string, params: URLSearchParams) {
  const query = params.toString();
  if (!query) return destination;

  const hashIndex = destination.indexOf('#');
  const base = hashIndex === -1 ? destination : destination.slice(0, hashIndex);
  const hash = hashIndex === -1 ? '' : destination.slice(hashIndex);

  let separator = '?';
  if (base.includes('?')) {
    separator = base.endsWith('?') || base.endsWith('&') ? '' : '&';
  }
  return `${base}${separator}${query}${hash}`;
}

function VerifyPageContent() {
  const searchParams = useSearchParams();
  const destination = (searchParams.get('destination') ?? '').trim();
  const [phone, setPhone] = useState<string>(searchParams.get('phone') ?? '');
  const [isRedirecting, setIsRedirecting] = useState(false);

  let error = '';
  if (destination === '') {
    error = 'Invalid verification link. Destination is missing.';
  } else if (!isAllowedDestination(destination)) {
    error = 'Invalid verification link. Destination is not allowed.';
  }

  const handleVerify = () => {
    if (error) return;
    setIsRedirecting(true);

    // Copy every current query param, remove ONLY "phone", then redirect.
    const params = new URLSearchParams(searchParams.toString());
    params.delete('phone');

    window.location.href = buildRedirectUrl(destination, params);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-[#E2E8F0]">
        <div className="h-1.5 bg-[#1D4ED8]" />
        <div className="p-6 sm:p-10 text-center">
          <div className="w-20 h-20 bg-[#1E3A8A] rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-white" strokeWidth={3} />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E3A8A] mb-6">Validate your number.</h1>

          {error ? (
            <p role="alert" className="text-[#1F2937] text-base sm:text-lg">
              {error}
            </p>
          ) : (
            <>
              <div className="mb-6">
                <label htmlFor="phone" className="sr-only">
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  className="w-full bg-[#F8FAFC] rounded-lg p-3 sm:p-4 text-lg sm:text-xl font-bold text-[#1E3A8A] tracking-wider text-center border-2 border-[#E2E8F0] focus:border-[#1D4ED8] focus:outline-none transition-colors"
                />
              </div>

              <button
                type="button"
                onClick={handleVerify}
                disabled={isRedirecting}
                className={`w-full py-3 sm:py-4 px-4 sm:px-6 rounded-lg text-base sm:text-lg font-semibold text-white transition-colors ${
                  isRedirecting
                    ? 'bg-[#64748B] cursor-not-allowed'
                    : 'bg-[#1D4ED8] hover:bg-[#1E40AF] shadow-lg cursor-pointer'
                }`}
              >
                {isRedirecting ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Redirecting...
                  </span>
                ) : (
                  'Verify'
                )}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mt-8">
        <Logo height={30} />
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1D4ED8]"></div>
        </div>
      }
    >
      <VerifyPageContent />
    </Suspense>
  );
}

'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Building2, MessageSquareText, ShieldCheck, CheckCircle } from 'lucide-react';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';
import { siteConfig, noSharingSentence } from '@/lib/siteConfig';

const inputClass =
  'block w-full px-4 py-3 border border-[#E2E8F0] rounded-lg text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Hero Section */}
      <section className="bg-[#DBEAFE] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-extrabold text-[#1E3A8A] mb-4">Contact Us</h1>
          <p className="text-xl text-[#1F2937] max-w-2xl mx-auto">
            Have a question or want to see Subsitu in action? Send us a note and our team will be in touch.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16">

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-[#1E3A8A] mb-8">Get in Touch</h2>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-[#DBEAFE] rounded-full flex items-center justify-center mr-5">
                  <Building2 className="w-6 h-6 text-[#1D4ED8]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#1E3A8A] mb-1">Company</h3>
                  <p className="text-[#1F2937] text-lg">{siteConfig.dba}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-[#DBEAFE] rounded-full flex items-center justify-center mr-5">
                  <MapPin className="w-6 h-6 text-[#1D4ED8]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#1E3A8A] mb-1">Address</h3>
                  <p className="text-[#1F2937] text-lg leading-relaxed">
                    {siteConfig.addressLine1}<br />
                    {siteConfig.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-[#DBEAFE] rounded-full flex items-center justify-center mr-5">
                  <Phone className="w-6 h-6 text-[#1D4ED8]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#1E3A8A] mb-1">Phone</h3>
                  <a href={siteConfig.phoneHref} className="text-[#1F2937] hover:text-[#1D4ED8] text-lg">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-[#DBEAFE] rounded-full flex items-center justify-center mr-5">
                  <Mail className="w-6 h-6 text-[#1D4ED8]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#1E3A8A] mb-1">Email</h3>
                  <a href={`mailto:${siteConfig.email}`} className="text-[#1F2937] hover:text-[#1D4ED8] text-lg">
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-[#DBEAFE] rounded-full flex items-center justify-center mr-5">
                  <Clock className="w-6 h-6 text-[#1D4ED8]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#1E3A8A] mb-1">Business Hours</h3>
                  <p className="text-[#1F2937] text-lg">{siteConfig.hours}</p>
                </div>
              </div>
            </div>

            {/* Text messaging note */}
            <div className="mt-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <div className="flex items-center mb-2">
                <MessageSquareText className="w-5 h-5 text-[#1D4ED8] mr-2" />
                <h3 className="text-lg font-semibold text-[#1E3A8A]">Text messaging</h3>
              </div>
              <p className="text-[#1F2937]">
                To stop text messages, reply STOP to any message. For help, reply HELP or email {siteConfig.email}.
              </p>
            </div>

            {/* Privacy block */}
            <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <div className="flex items-center mb-2">
                <ShieldCheck className="w-5 h-5 text-[#1D4ED8] mr-2" />
                <h3 className="text-lg font-semibold text-[#1E3A8A]">Your privacy</h3>
              </div>
              <p className="text-[#1F2937]">{noSharingSentence}</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-[#E2E8F0] self-start">
            {submitted ? (
              <div className="text-center py-12" role="status">
                <div className="w-20 h-20 bg-[#DBEAFE] rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-[#1D4ED8]" />
                </div>
                <h2 className="text-2xl font-bold text-[#1E3A8A] mb-3">Thank you</h2>
                <p className="text-[#1F2937]">
                  Thanks — our team will be in touch within one business day.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-[#1E3A8A] mb-6">Request a Demo or Ask a Question</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#1E3A8A] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1E3A8A] mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="you@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-[#1E3A8A] mb-2">
                      Company *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      required
                      autoComplete="organization"
                      value={formData.company}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Company name"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#1E3A8A] mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="How can we help?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 px-6 rounded-lg text-lg font-semibold text-white transition-colors ${
                      isSubmitting
                        ? 'bg-[#64748B] cursor-not-allowed'
                        : 'bg-[#1D4ED8] hover:bg-[#1E40AF] shadow-lg'
                    }`}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

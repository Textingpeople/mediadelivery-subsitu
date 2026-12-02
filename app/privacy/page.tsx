import { LegalLayout, H2, H3, P, UL, TextLink, ContactBlock } from '@/app/components/Legal';
import SampleMessages from '@/app/components/SampleMessages';
import { siteConfig, textsNeverLine, noSharingSentence } from '@/lib/siteConfig';

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="December 2, 2026">
      <H2>1. Introduction</H2>
      <P>
        {siteConfig.dba} (&quot;Subsitu,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our employee recognition and engagement platform and our website at {siteConfig.domain}.
      </P>

      <H2>2. Information We Collect</H2>
      <H3>2.1 Information You Provide</H3>
      <P>When you create an account, we may collect:</P>
      <UL>
        <li>Your name</li>
        <li>Your work email</li>
        <li>Your Company ID</li>
        <li>Your mobile number, if you provide it for text messages</li>
      </UL>

      <H3>2.2 Recognition Activity</H3>
      <P>When you use Subsitu, we collect recognition activity such as:</P>
      <UL>
        <li>Shoutouts, badges and milestones you send or receive</li>
        <li>Nominations you submit or receive</li>
        <li>Your notification preferences</li>
      </UL>

      <H3>2.3 Information Collected Automatically</H3>
      <P>We also collect basic usage data, such as:</P>
      <UL>
        <li>Device information (browser type, operating system)</li>
        <li>IP address</li>
        <li>Pages visited and general usage of the platform</li>
      </UL>

      <H2>3. How We Use Your Information</H2>
      <P>We use the information we collect to:</P>
      <UL>
        <li>Power recognition, milestone celebrations and notifications</li>
        <li>Provide, maintain and support the platform and your account</li>
        <li>Send you service-related communications and, if you opt in, text messages</li>
        <li>Generate aggregate engagement insights for your employer</li>
        <li>Detect and prevent fraud or abuse</li>
        <li>Comply with legal obligations</li>
      </UL>

      <H2>4. Employers</H2>
      <P>
        Employers see recognition activity within their workspace and aggregate engagement insights.
      </P>

      <H2>5. SMS Communications</H2>
      <P>
        If you opt in, Subsitu sends text messages to the mobile number you provide for the following purposes:
      </P>
      <UL>
        <li>Account Notifications: shoutouts you receive, nomination reminders and account updates</li>
        <li>Recognition activity alerts</li>
        <li>Optional promotional messages, such as new feature announcements and webinar invitations</li>
      </UL>
      <P>
        Account Notifications and Promotional Marketing each require a separate, optional opt-in, which you can give at{' '}
        <TextLink href="/signup">subsitu.com/signup</TextLink>. Consent is not a condition of purchase. Message frequency varies. Message &amp; data rates may apply. Reply <strong>STOP</strong> to any message to opt out at any time, or reply <strong>HELP</strong> for help. You can also email{' '}
        <TextLink href={`mailto:${siteConfig.email}`}>{siteConfig.email}</TextLink>. See our{' '}
        <TextLink href="/sms-policy">SMS Policy</TextLink> for full details.
      </P>
      <P>Examples of the messages we send:</P>
      <div className="mb-6">
        <SampleMessages />
      </div>
      <P>{textsNeverLine}</P>

      <H2>6. Information Sharing and Disclosure</H2>
      <P>We may share your information in the following limited situations:</P>

      <H3>6.1 Service Providers</H3>
      <P>
        Third-party vendors who perform services on our behalf, such as hosting, analytics and customer support. These providers are contractually obligated to protect your information.
      </P>

      <H3>6.2 Business Transfers</H3>
      <P>
        In connection with any merger, sale of company assets, financing, or acquisition of all or a portion of our business.
      </P>

      <H3>6.3 Legal Requirements</H3>
      <P>
        When required by law, court order, or government regulation, or when we believe disclosure is necessary to protect our rights, your safety, or the safety of others.
      </P>

      <H3>6.4 With Your Consent</H3>
      <P>We may share your information for any other purpose with your explicit consent.</P>

      <H3>6.5 Mobile Information</H3>
      <P>{noSharingSentence}</P>
      <P>
        <strong>
          Mobile numbers and SMS opt-in data are never shared with service providers or third parties for marketing purposes.
        </strong>
      </P>

      <H2>7. Your Choices</H2>
      <P>Depending on your location, you may have the following choices and rights:</P>
      <UL>
        <li><strong>Access:</strong> Request access to the personal information we hold about you</li>
        <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
        <li><strong>Deletion:</strong> Request deletion of your personal information</li>
        <li><strong>Text messages:</strong> Reply STOP to any message to opt out at any time</li>
        <li><strong>Marketing:</strong> Opt out of promotional communications</li>
      </UL>
      <P>
        To exercise these choices, contact us at{' '}
        <TextLink href={`mailto:${siteConfig.email}`}>{siteConfig.email}</TextLink>.
      </P>

      <H2>8. Data Security</H2>
      <P>
        We use appropriate technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction, including encryption of data in transit (HTTPS/TLS) and access controls. No method of transmission or storage is completely secure, so we cannot promise absolute security.
      </P>

      <H2>9. Data Retention</H2>
      <P>
        We keep your information only as long as necessary for the purposes described in this Privacy Policy, unless a longer retention period is required or permitted by law.
      </P>

      <H2>10. Cookies</H2>
      <P>
        We use cookies and similar technologies to operate the site and understand how it is used. You can set your browser to refuse cookies, but some parts of the service may not work without them.
      </P>

      <H2>11. Children&apos;s Privacy</H2>
      <P>
        Subsitu is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe a child has provided us information, please contact us and we will delete it.
      </P>

      <H2>12. Changes to This Privacy Policy</H2>
      <P>
        We may update this Privacy Policy from time to time. We will post the updated policy on this page and update the &quot;Last Updated&quot; date.
      </P>

      <H2>13. Contact Us</H2>
      <P>If you have any questions about this Privacy Policy, please contact us:</P>
      <ContactBlock showDisclaimer />
    </LegalLayout>
  );
}

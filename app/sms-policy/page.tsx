import { LegalLayout, H2, P, TextLink, ContactBlock } from '@/app/components/Legal';
import KeywordResponses from '@/app/components/KeywordResponses';
import SampleMessages from '@/app/components/SampleMessages';
import { siteConfig, keywordResponses, textsNeverLine, noSharingSentence, disclaimer } from '@/lib/siteConfig';

export default function SmsPolicyPage() {
  return (
    <LegalLayout title="SMS Policy" updated="December 2, 2026">
      <H2>1. Program Description</H2>
      <P>
        Subsitu sends two types of text messages to employees who opt in: (1) Account Notifications — shoutouts you receive, nomination reminders and account updates; and (2) Promotional Marketing — new feature announcements and webinar invitations. Each requires separate opt-in.
      </P>

      <H2>2. How to Opt In</H2>
      <P>
        To opt in, check the optional SMS box(es) at <TextLink href="/signup">subsitu.com/signup</TextLink> and provide a mobile number. You may choose Account Notifications, Promotional Marketing, both, or neither. Consent is not a condition of purchase, and you can use Subsitu without receiving text messages.
      </P>

      <H2>3. Message Frequency and Rates</H2>
      <P>Message frequency varies. Message &amp; data rates may apply.</P>

      <H2>4. Opt Out and Help</H2>
      <P>
        You can opt out at any time by replying <strong>STOP</strong> to any message. For help, reply <strong>HELP</strong>, email{' '}
        <TextLink href={`mailto:${siteConfig.email}`}>{siteConfig.email}</TextLink> or call{' '}
        <TextLink href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</TextLink>.
      </P>

      <H2>5. Keyword Responses</H2>
      <div className="mb-6">
        <KeywordResponses responses={keywordResponses} />
      </div>

      <H2>6. Sample Messages</H2>
      <div className="mb-6">
        <SampleMessages />
      </div>

      <H2>7. Message Content</H2>
      <P>{textsNeverLine}</P>

      <H2>8. Carrier Disclaimer</H2>
      <P>Carriers are not liable for delayed or undelivered messages.</P>

      <H2>9. Privacy</H2>
      <P>
        {noSharingSentence} See our <TextLink href="/privacy">Privacy Policy</TextLink> for more information.
      </P>

      <H2>10. Contact Us</H2>
      <ContactBlock />
      <p className="text-xs text-[#64748B] leading-relaxed mb-6">{disclaimer}</p>
    </LegalLayout>
  );
}

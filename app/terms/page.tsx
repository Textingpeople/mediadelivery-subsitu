import { LegalLayout, H2, H3, P, UL, TextLink, ContactBlock } from '@/app/components/Legal';
import KeywordResponses from '@/app/components/KeywordResponses';
import SampleMessages from '@/app/components/SampleMessages';
import { siteConfig, keywordResponses, textsNeverLine, noSharingSentence } from '@/lib/siteConfig';

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="December 2, 2026">
      <H2>1. Acceptance of Terms</H2>
      <P>
        By accessing or using the employee recognition and engagement platform operated by {siteConfig.dba} (&quot;Subsitu,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) (the &quot;Service&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, you may not access or use the Service. These Terms apply to all users of the Service, including businesses, HR administrators, managers, and employees.
      </P>

      <H2>2. Description of Service</H2>
      <P>
        Subsitu provides employee recognition and engagement software — peer shoutouts, badges, milestone celebrations, nominations and engagement insights. The Service includes:
      </P>
      <UL>
        <li>Peer-to-peer shoutouts and manager recognition</li>
        <li>Badges, milestone celebrations (birthdays, work anniversaries and project wins) and monthly nominations</li>
        <li>A shared recognition feed for your team</li>
        <li>Engagement insights and analytics for employers</li>
        <li>Multi-department and multi-location support</li>
        <li>Optional email and text message alerts when you are recognized</li>
      </UL>
      <P>
        Recognition on Subsitu (shoutouts, badges, milestones) has no cash value and cannot be exchanged for gift cards, cash or prizes. Subsitu does not process payments.
      </P>

      <H2>3. Account Registration and Security</H2>
      <H3>3.1 Account Creation</H3>
      <P>
        To use the Service, you must create an account by providing accurate, complete, and current information. You are responsible for all activities that occur under your account.
      </P>
      <H3>3.2 Account Security</H3>
      <P>
        You agree to notify us promptly of any unauthorized use of your account or any other breach of security. We will not be liable for any loss or damage arising from your failure to comply with these security obligations.
      </P>
      <H3>3.3 Account Eligibility</H3>
      <P>
        You must be at least 18 years old and have the legal capacity to enter into contracts to use the Service. By using the Service, you represent and warrant that you meet these requirements.
      </P>

      <H2>4. Acceptable Use Policy</H2>
      <P>You agree not to use the Service to:</P>
      <UL>
        <li>Violate any applicable laws, regulations, or third-party rights</li>
        <li>Send spam, unsolicited messages, or engage in fraudulent activities</li>
        <li>Post harassing, discriminatory, false or abusive shoutouts or other content</li>
        <li>Transmit malware, viruses, or other harmful code</li>
        <li>Interfere with or disrupt the Service or servers</li>
        <li>Attempt to gain unauthorized access to any part of the Service</li>
        <li>Impersonate any person or entity or misrepresent your affiliation</li>
        <li>Collect or harvest personal information without consent</li>
        <li>Use the Service for any illegal or unauthorized purpose</li>
      </UL>

      <H2>5. Recognition Program Rules</H2>
      <H3>5.1 Program Configuration</H3>
      <P>
        You are responsible for configuring your recognition program in compliance with all applicable employment laws and regulations, and for clearly communicating your program&apos;s guidelines to your employees.
      </P>
      <H3>5.2 Employee Consent</H3>
      <P>
        You must obtain appropriate consent from your employees before sending them any communications related to the program, including SMS notifications.
      </P>
      <H3>5.3 No Cash Value</H3>
      <P>
        Recognition on Subsitu (shoutouts, badges, milestones) has no cash value and cannot be exchanged for gift cards, cash or prizes. Subsitu does not process payments.
      </P>

      <H2>6. Fees</H2>
      <H3>6.1 Service Fees</H3>
      <P>
        Fees for the Service, if any, will be specified in your service agreement with {siteConfig.dba}. You agree to pay all applicable fees in accordance with the terms presented to you.
      </P>
      <H3>6.2 Changes to Fees</H3>
      <P>
        We may change our fees with reasonable notice. Continued use of the Service after fee changes constitutes acceptance of the new fees.
      </P>

      <H2>7. Intellectual Property Rights</H2>
      <H3>7.1 Our Rights</H3>
      <P>
        The Service and all content, features, and functionality are owned by {siteConfig.dba} and are protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or create derivative works based on the Service without our express written permission.
      </P>
      <H3>7.2 Your Content</H3>
      <P>
        You retain ownership of any content you submit through the Service. By submitting content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, and display such content solely for the purpose of providing the Service.
      </P>

      <H2>8. Service Availability and Support</H2>
      <H3>8.1 Availability</H3>
      <P>
        We work to keep the Service available but do not guarantee uninterrupted access. We may perform scheduled maintenance with advance notice when possible.
      </P>
      <H3>8.2 Support</H3>
      <P>
        We provide email support during business hours ({siteConfig.hours}). Response times may vary based on the nature of your inquiry.
      </P>

      <H2>9. Data and Privacy</H2>
      <P>
        Your use of the Service is also governed by our <TextLink href="/privacy">Privacy Policy</TextLink>. By using the Service, you consent to our collection and use of information as described in the Privacy Policy.
      </P>

      <H2>10. Disclaimers and Limitations of Liability</H2>
      <H3>10.1 Service &quot;As Is&quot;</H3>
      <P>
        THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
      </P>
      <H3>10.2 Limitation of Liability</H3>
      <P>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, SUBSITU SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES.
      </P>
      <H3>10.3 Maximum Liability</H3>
      <P>
        Our total liability to you for all claims arising from or related to the Service shall not exceed the amount you paid us in the twelve (12) months preceding the claim.
      </P>

      <H2>11. Indemnification</H2>
      <P>
        You agree to indemnify, defend, and hold harmless {siteConfig.dba} and its officers, directors, employees, and agents from any claims, liabilities, damages, losses, and expenses (including reasonable attorney fees) arising from:
      </P>
      <UL>
        <li>Your use of the Service</li>
        <li>Your violation of these Terms</li>
        <li>Your violation of any rights of another party</li>
        <li>Your violation of applicable laws or regulations</li>
        <li>Your recognition program and the content you or your employees submit through the Service</li>
      </UL>

      <H2>12. Termination</H2>
      <H3>12.1 Termination by You</H3>
      <P>
        You may terminate your account at any time by contacting us. Upon termination, your right to use the Service will immediately cease.
      </P>
      <H3>12.2 Termination by Us</H3>
      <P>
        We may suspend or terminate your access to the Service at any time, with or without cause, with or without notice. Reasons for termination may include violation of these Terms, non-payment, or any conduct that we believe is harmful to other users or the Service.
      </P>

      <H2>13. Dispute Resolution</H2>
      <H3>13.1 Informal Resolution</H3>
      <P>
        Before filing a claim, you agree to contact us and attempt to resolve the dispute informally by sending a written notice describing the dispute and your proposed resolution.
      </P>
      <H3>13.2 Arbitration</H3>
      <P>
        If we cannot resolve the dispute informally, any dispute arising from these Terms or the Service shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.
      </P>
      <H3>13.3 Class Action Waiver</H3>
      <P>
        You agree that any dispute resolution proceedings will be conducted only on an individual basis and not in a class, consolidated, or representative action.
      </P>

      <H2>14. General Provisions</H2>
      <H3>14.1 Governing Law</H3>
      <P>
        These Terms shall be governed by and construed in accordance with the laws of the State of New Jersey, without regard to its conflict of law provisions.
      </P>
      <H3>14.2 Entire Agreement</H3>
      <P>
        These Terms, together with our Privacy Policy and SMS Policy, constitute the entire agreement between you and {siteConfig.dba} regarding the Service and supersede all prior agreements.
      </P>
      <H3>14.3 Severability</H3>
      <P>
        If any provision of these Terms is found to be unenforceable, the remaining provisions will continue in full force and effect.
      </P>

      <H2>15. Changes to Terms</H2>
      <P>
        We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our website and updating the &quot;Last Updated&quot; date. Your continued use of the Service after changes become effective constitutes acceptance of the modified Terms.
      </P>

      <H2>16. SMS Communications Policy</H2>

      <H3>16.1 What We Send</H3>
      <P>
        Subsitu sends two types of text messages to users who opt in: (1) Account Notifications — shoutouts you receive, nomination reminders and account updates; and (2) Promotional Marketing — new feature announcements and webinar invitations.
      </P>

      <H3>16.2 Opt-In</H3>
      <P>
        Each message type has a separate, optional opt-in, which you can give by checking the corresponding SMS box at <TextLink href="/signup">subsitu.com/signup</TextLink> and providing a mobile number. Consent is not a condition of purchase, and you can use the Service without receiving text messages.
      </P>

      <H3>16.3 Message Frequency and Rates</H3>
      <P>Message frequency varies. Message &amp; data rates may apply.</P>

      <H3>16.4 Opt-Out and Help</H3>
      <P>
        Reply <strong>STOP</strong> to any message to opt out at any time. For help, reply <strong>HELP</strong>, email{' '}
        <TextLink href={`mailto:${siteConfig.email}`}>{siteConfig.email}</TextLink> or call{' '}
        <TextLink href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</TextLink>.
      </P>

      <H3>16.5 Keyword Responses</H3>
      <div className="mb-6">
        <KeywordResponses responses={keywordResponses} />
      </div>

      <H3>16.6 Sample Messages</H3>
      <div className="mb-6">
        <SampleMessages />
      </div>

      <H3>16.7 Message Content</H3>
      <P>{textsNeverLine}</P>

      <H3>16.8 Carrier Disclaimer</H3>
      <P>Carriers are not liable for delayed or undelivered messages.</P>

      <H3>16.9 Mobile Information</H3>
      <P>
        {noSharingSentence} See our <TextLink href="/sms-policy">SMS Policy</TextLink> and <TextLink href="/privacy">Privacy Policy</TextLink> for more information.
      </P>

      <H2>17. Contact Information</H2>
      <P>If you have any questions about these Terms, please contact us:</P>
      <ContactBlock showDisclaimer />
    </LegalLayout>
  );
}

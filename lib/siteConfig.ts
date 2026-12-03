export const siteConfig = {
  brand: 'Subsitu',
  domain: 'subsitu.com',
  url: 'https://subsitu.com',
  legalName: 'Media Delivery Solutions LLC',
  dba: 'Media Delivery Solutions LLC d/b/a Subsitu',
  address: '9 Johnston Dr, Bloomsbury, NJ 08804',
  addressLine1: '9 Johnston Dr',
  addressLine2: 'Bloomsbury, NJ 08804',
  phoneDisplay: '+1 (888) 482-5843',
  phoneHref: 'tel:+18884825843',
  email: 'support@subsitu.com',
  hours: 'Monday – Friday, 9am – 6pm ET',
  tagline: 'Recognition that people actually feel.',
};

export const colors = {
  primary: '#1E3A8A', accent: '#1D4ED8', accentHover: '#1E40AF', accentBg: '#DBEAFE',
  light: '#BFDBFE', gold: '#F59E0B', bg: '#F8FAFC', text: '#1F2937', muted: '#64748B', border: '#E2E8F0',
};

export const disclaimer =
  'Subsitu provides employee recognition and engagement software for participating employers. Recognition on Subsitu — shoutouts, badges and milestones — has no cash value and cannot be redeemed for gift cards, cash or prizes. Subsitu does not process payments. Subsitu is operated by Media Delivery Solutions LLC.';

export const noSharingSentence =
  'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.';

export const textsNeverLine =
  'Subsitu texts never ask for passwords, bank account numbers, card numbers, or Social Security numbers.';

export const sampleMessages = [
  { type: 'Account Notification', text: "Subsitu: You're subscribed to recognition alerts from Subsitu. Msg frequency varies. Msg & data rates may apply. Reply HELP for help. Reply STOP to opt out." },
  { type: 'Account Notification', text: "Subsitu: A teammate just sent you a shoutout for leading Tuesday's client call. See it in your Subsitu feed. Reply STOP to opt out." },
  { type: 'Account Notification', text: "Subsitu: Reminder: your team's monthly nominations close Friday. Recognize a coworker in your dashboard. Reply STOP to opt out." },
  { type: 'Promotional', text: "Subsitu: New in Subsitu: work anniversary cards your whole team can sign. See what's new in your dashboard. Reply STOP to opt out." },
  { type: 'Promotional', text: 'Subsitu: Join our live webinar on building a recognition culture for hybrid teams next Thursday. Save your seat at subsitu.com. Reply STOP to opt out.' },
];

export const keywordResponses = {
  START: 'Subsitu: You have been successfully subscribed to messages. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel',
  HELP: 'Subsitu: support@subsitu.com for help. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel.',
  STOP: 'Subsitu: You have successfully been unsubscribed & will not receive any more messages from this number. Reply START to resubscribe',
};

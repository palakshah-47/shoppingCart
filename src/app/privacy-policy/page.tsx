import Link from 'next/link';
import type { Metadata } from 'next';
import InfoPage from '../components/InfoPage';

export const metadata: Metadata = {
  title: 'Privacy Policy - Fingerhut',
  description:
    'How Fingerhut collects, uses and protects your personal information.',
};

const PrivacyPolicyPage = () => {
  return (
    <InfoPage
      title="Privacy Policy"
      intro="This page explains what information we collect when you use our store and how we use it."
      sections={[
        {
          heading: 'Information we collect',
          body: [
            'When you create an account we collect your name, email address and a password (stored in hashed form). When you place an order we also collect your delivery address and the items you purchased.',
            'If you use the shopping assistant chat, the messages you send are processed to produce a reply.',
          ],
        },
        {
          heading: 'How we use it',
          body: [
            'We use your information to create and manage your account, process and deliver your orders, show your order history, and respond to support requests.',
          ],
        },
        {
          heading: 'Payments',
          body: [
            'Payments are handled by Stripe. Your card details are sent directly to Stripe and are not stored on our servers.',
          ],
        },
        {
          heading: 'Sharing your information',
          body: [
            'We do not sell your personal information. We share it only with service providers needed to run the store, such as our payment processor and the AI service that powers the shopping assistant, or when required by law.',
          ],
        },
        {
          heading: 'Your choices',
          body: [
            <>
              To ask about, correct or delete the information we hold
              about you, please{' '}
              <Link
                href="/contact"
                className="underline">
                contact us
              </Link>
              .
            </>,
          ],
        },
      ]}
    />
  );
};

export default PrivacyPolicyPage;

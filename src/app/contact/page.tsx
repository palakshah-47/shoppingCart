import Link from 'next/link';
import type { Metadata } from 'next';
import InfoPage from '../components/InfoPage';

export const metadata: Metadata = {
  title: 'Contact Us - Fingerhut',
  description:
    'Get help with products, orders, shipping and returns at Fingerhut.',
};

// Set NEXT_PUBLIC_SUPPORT_EMAIL to show a support address on this page.
const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;

const ContactPage = () => {
  return (
    <InfoPage
      title="Contact Us"
      intro="Questions about a product, an order or a delivery? Here is the quickest way to get help."
      sections={[
        {
          heading: 'Product questions',
          body: [
            'Use the chat assistant in the bottom-right corner of any page. It can search products, compare options and suggest alternatives. You can also try the search bar, for example "blue dress under $50".',
          ],
        },
        {
          heading: 'Order status',
          body: [
            <>
              Sign in and open{' '}
              <Link
                href="/orders"
                className="underline">
                My Orders
              </Link>{' '}
              to see whether your order is pending, dispatched or
              delivered.
            </>,
          ],
        },
        ...(supportEmail
          ? [
              {
                heading: 'Email us',
                body: [
                  <>
                    For anything else, including returns and delivery
                    problems, write to{' '}
                    <a
                      href={`mailto:${supportEmail}`}
                      className="underline">
                      {supportEmail}
                    </a>
                    . Please include your order number.
                  </>,
                ],
              },
            ]
          : []),
        {
          heading: 'Helpful pages',
          body: [
            <>
              <Link
                href="/shipping-policy"
                className="underline">
                Shipping Policy
              </Link>
              {' · '}
              <Link
                href="/returns"
                className="underline">
                Returns & Exchanges
              </Link>
              {' · '}
              <Link
                href="/faqs"
                className="underline">
                FAQs
              </Link>
            </>,
          ],
        },
      ]}
    />
  );
};

export default ContactPage;

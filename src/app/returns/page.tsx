import Link from 'next/link';
import type { Metadata } from 'next';
import InfoPage from '../components/InfoPage';

export const metadata: Metadata = {
  title: 'Returns & Exchanges - Fingerhut',
  description:
    'How to return or exchange an item you bought from Fingerhut.',
};

const ReturnsPage = () => {
  return (
    <InfoPage
      title="Returns & Exchanges"
      intro="If something is not right with your order, we want to make it right."
      sections={[
        {
          heading: 'Before you start',
          body: [
            <>
              Check the status of your order in{' '}
              <Link
                href="/orders"
                className="underline">
                My Orders
              </Link>
              . Returns and exchanges apply to orders that have been
              dispatched or delivered. An order that is still pending
              has not been paid for or sent yet.
            </>,
          ],
        },
        {
          heading: 'How to request a return or exchange',
          body: [
            <>
              Returns are handled by our support team rather than
              through the website. Please{' '}
              <Link
                href="/contact"
                className="underline">
                contact us
              </Link>{' '}
              with your order number, the item you want to return,
              and the reason (wrong item, damaged, or does not
              fit/suit you). We will reply with the next steps.
            </>,
          ],
        },
        {
          heading: 'What to expect',
          body: [
            'Items should be unused and in their original condition and packaging. For a damaged or incorrect item, include a photo when you contact us so we can resolve it faster.',
            'Refunds go back to the card you paid with at checkout. Your bank may need some time to show the credit.',
          ],
        },
      ]}
    />
  );
};

export default ReturnsPage;

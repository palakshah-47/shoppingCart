import Link from 'next/link';
import type { Metadata } from 'next';
import InfoPage from '../components/InfoPage';

export const metadata: Metadata = {
  title: 'Shipping Policy - Fingerhut',
  description:
    'Where Fingerhut ships, how orders are processed, and how to track the status of your delivery.',
};

const ShippingPolicyPage = () => {
  return (
    <InfoPage
      title="Shipping Policy"
      intro="How your Fingerhut order gets from checkout to your door."
      sections={[
        {
          heading: 'Where we ship',
          body: [
            'We currently deliver to addresses in the United States and Kenya. Other countries are not available at checkout.',
          ],
        },
        {
          heading: 'Placing and paying for your order',
          body: [
            'You enter your delivery address at checkout and pay securely by card through Stripe. Prices and payments are in US dollars (USD). The total at checkout is the sum of the items in your cart.',
            'Your order is created when checkout starts and stays pending until your payment is confirmed. We only prepare orders whose payment has gone through.',
          ],
        },
        {
          heading: 'Order status and tracking',
          body: [
            'Every order has a delivery status that moves through three steps: pending, dispatched, then delivered.',
            <>
              You can follow your order at any time from{' '}
              <Link
                href="/orders"
                className="underline">
                My Orders
              </Link>
              . You need to be signed in to see it.
            </>,
          ],
        },
        {
          heading: 'Delivery problems',
          body: [
            <>
              If your order is late, arrives damaged, or the address
              was entered incorrectly, please{' '}
              <Link
                href="/contact"
                className="underline">
                contact us
              </Link>{' '}
              with your order number and we will help.
            </>,
          ],
        },
        {
          heading: 'Reviewing your purchase',
          body: [
            'Once an order is marked delivered, you can leave a rating and review on the product page.',
          ],
        },
      ]}
    />
  );
};

export default ShippingPolicyPage;

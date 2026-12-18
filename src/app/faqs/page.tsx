import Link from 'next/link';
import type { Metadata } from 'next';
import Container from '../components/Container';

export const metadata: Metadata = {
  title: 'FAQs - Fingerhut',
  description:
    'Answers to common questions about shopping, payment, delivery, reviews and accounts at Fingerhut.',
};

interface Faq {
  question: string;
  answer: React.ReactNode;
}

const faqs: Faq[] = [
  {
    question: 'How do I find a product?',
    answer: (
      <>
        Browse by category from the menu under the header, or type in
        the search bar. Search understands plain language, such as
        &quot;blue dress under $50&quot;. The chat assistant in the
        bottom-right corner can also suggest products.
      </>
    ),
  },
  {
    question: 'Do I need an account to buy?',
    answer: (
      <>
        Yes. You can browse and fill your cart freely, but you need to{' '}
        <Link
          href="/login"
          className="underline">
          sign in
        </Link>{' '}
        or{' '}
        <Link
          href="/register"
          className="underline">
          create an account
        </Link>{' '}
        to check out.
      </>
    ),
  },
  {
    question: 'How can I pay?',
    answer:
      'Payment is by card, processed securely by Stripe. Prices are shown and charged in US dollars (USD).',
  },
  {
    question: 'Where do you deliver?',
    answer:
      'Currently to addresses in the United States and Kenya.',
  },
  {
    question: 'How do I track my order?',
    answer: (
      <>
        Open{' '}
        <Link
          href="/orders"
          className="underline">
          My Orders
        </Link>
        . Each order shows its payment status and a delivery status of
        pending, dispatched or delivered.
      </>
    ),
  },
  {
    question: 'Can I review a product?',
    answer:
      'Yes, once your order for that product has been marked delivered you can leave a rating and a comment on the product page. Each product can be reviewed once per account.',
  },
  {
    question: 'What if my order has a problem?',
    answer: (
      <>
        See our{' '}
        <Link
          href="/returns"
          className="underline">
          Returns & Exchanges
        </Link>{' '}
        page, or{' '}
        <Link
          href="/contact"
          className="underline">
          contact us
        </Link>{' '}
        with your order number.
      </>
    ),
  },
];

const FaqsPage = () => {
  return (
    <div className="pt-8">
      <Container>
        <article className="mx-auto max-w-3xl pb-8">
          <h1 className="mb-2 text-2xl font-bold">
            Frequently Asked Questions
          </h1>
          <p className="mb-6 text-slate-600">
            Quick answers to the things people ask most.
          </p>
          <div className="flex flex-col divide-y divide-slate-200 rounded-xl border border-slate-200">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group p-4">
                <summary className="cursor-pointer font-semibold focus-visible:outline focus-visible:outline-2">
                  {faq.question}
                </summary>
                <p className="mt-2">{faq.answer}</p>
              </details>
            ))}
          </div>
        </article>
      </Container>
    </div>
  );
};

export default FaqsPage;

import Container from './Container';

export interface InfoSection {
  heading: string;
  /** Paragraphs rendered in order. Strings or JSX (e.g. text with links). */
  body: React.ReactNode[];
}

interface InfoPageProps {
  title: string;
  intro?: string;
  sections: InfoSection[];
  children?: React.ReactNode;
}

/**
 * Shared layout for static content pages (contact, shipping, returns, FAQs).
 */
const InfoPage: React.FC<InfoPageProps> = ({
  title,
  intro,
  sections,
  children,
}) => {
  return (
    <div className="pt-8">
      <Container>
        <article className="mx-auto max-w-3xl pb-8">
          <h1 className="mb-2 text-2xl font-bold">{title}</h1>
          {intro && (
            <p className="mb-6 text-slate-600">{intro}</p>
          )}
          {sections.map((section) => (
            <section
              key={section.heading}
              className="mb-6">
              <h2 className="mb-2 text-lg font-semibold">
                {section.heading}
              </h2>
              <div className="flex flex-col gap-2">
                {section.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          {children}
        </article>
      </Container>
    </div>
  );
};

export default InfoPage;

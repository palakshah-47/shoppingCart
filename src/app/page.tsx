export const revalidate = 0;
import Container from '@/app/components/Container';
import { TopBanner } from '@/app/components/TopBanner';
import TaglineReveal from '@/app/components/motion/TaglineReveal';
import ProductsPage from './products/page';

interface HomeProps {
  searchParams?: Promise<{ category: string }>;
}

export default async function Home({}: HomeProps) {
  return (
    <Container>
      <TopBanner />
      <TaglineReveal />
      <ProductsPage />
    </Container>
  );
}

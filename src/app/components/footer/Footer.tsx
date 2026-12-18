import Container from '../Container';
import Link from 'next/link';
import { FooterList } from './FooterList';

const Footer = () => {
  return (
    <footer className="text-black-200 body-6 mt-16 bg-footer">
      <Container>
        <div className="flex flex-col md:flex-row justify-between pt-16 pb-8">
          <FooterList>
            <h2 className="text-base font-bold mb-2">Shop Categories</h2>
            <Link href="/products?category=womens">Woman</Link>
            <Link href="/products?category=mens">Man</Link>
            <Link href="/products?category=furniture">Home & Furniture</Link>
            <Link href="/products?category=accessories">Accessories</Link>
            <Link href="/products?category=smartphones">Phones & Electronics</Link>
          </FooterList>
          <FooterList>
            <h2 className="text-base font-bold mb-2">Customer Service</h2>
            <Link href="/contact">Contact Us</Link>
            <Link href="/shipping-policy">Shipping Policy</Link>
            <Link href="/returns">Returns & Exchanges</Link>
            <Link href="/faqs">FAQs</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </FooterList>
          <div className="w-1/2 sm:w-full md:w-1/4 lg:w-1/6 mb-6 md:mr-4 flex flex-col ">
            <h2 className="text-base font-bold mb-2">About Us</h2>
            <p className="mb-2">
              At our store, we are dedicated to providing the latest and greatest items in each category to our
              customers. With a wide selection of Men/Women clothings, Home & Furnitures, Electronics and Accessories.
            </p>
            <p>&copy; {new Date().getFullYear()} Fingerhut online store. All rights reserved</p>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

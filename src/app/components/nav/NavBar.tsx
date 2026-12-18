export const revalidate = 0;
import Link from 'next/link';
import Image from 'next/image';
import Container from '../Container';
import logo from '../../assets/images/Logo.png';
import { Redressed } from 'next/font/google';
import CartCount from './CartCount';
import UserMenu from './UserMenu';
import { getCurrentUser } from '@/actions/getCurrentUser';
import Categories from './Categories';
import { Suspense } from 'react';
import SearchBar from './SearchBar';

const redressed = Redressed({
  subsets: ['latin'],
  weight: ['400'],
});

const NavBar = async () => {
  const currentUser = await getCurrentUser();
  return (
    <header className="sticky top-2 z-30 mx-auto w-[calc(100%-16px)] max-w-[1920px] rounded-2xl border border-slate-300/60 bg-slate-200/70 px-2 backdrop-blur-md transition-[transform,opacity] duration-500 ease-weighted">
      <div className="py-3">
        <Container>
          <div className="md:flex items-center md:gap-8 grid grid-cols-6 sm:grid justify-between gap-2 sm:grid-cols-5 sm:gap-1">
            <Link
              href="/"
              className={`${redressed.className} focus-ring press rounded-lg flex sm:col-span-1`}>
              <Image
                className="md:w-7 md:h-7 w-5 h-5 object-contain"
                src={logo}
                alt="eshopLogo"
              />
              fingerhut
            </Link>

            <div className="md:flex sm:col-span-1">
              <Suspense
                fallback={<div>Loading Search..</div>}>
                <SearchBar />
              </Suspense>
            </div>
            <div className="flex items-center gap-4  ml-48 md:gap-8 sm:col-span-1 sm:gap-4 sm:ml-40">
              <CartCount />
              <UserMenu currentUser={currentUser} />
            </div>
          </div>
          <Suspense
            fallback={<div>Loading Categories..</div>}>
            <Categories />
          </Suspense>
        </Container>
      </div>
    </header>
  );
};

export default NavBar;

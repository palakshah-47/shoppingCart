'use client';
import { formatPrice } from '@/app/utils/formatPrice';
import { truncateText } from '@/app/utils/truncateText';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { Product } from './types';
import { Suspense, useMemo, memo } from 'react';
import NullData from '../NullData';

interface ProductCardProps<TData> {
  data: TData;
  priority?: boolean;
}

// MUI Rating uses Emotion; SSR output (style tag) doesn't match client (span) and causes hydration errors.
// Load only on client to avoid mismatch.
const Rating = dynamic(() => import('@mui/material/Rating'), {
  ssr: false,
  loading: () => (
    <div className="flex flex-row gap-1 sm:hidden h-[1.5rem]" aria-hidden />
  ),
});

const ProductCardComponent: React.FC<ProductCardProps<any>> = ({
  data,
  priority,
}) => {
  const router = useRouter();
  const rating = useMemo(() => {
    if (!data?.reviews || data.reviews.length === 0) return 0;
    const total = data.reviews.reduce(
      (sum: number, review: any) => sum + review.rating,
      0,
    );
    return total / data.reviews.length;
  }, [data?.reviews]);

  return !data ? (
    <NullData title="No product data available" />
  ) : (
    <div
      className="card-lift col-span-1 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 p-2 text-center text-sm hover:border-slate-300 hover:shadow-md"
    // onClick={() => router.push(`products/${data.id}`)}
    >
      <div className="flex flex-col items-center w-full gap-1">
        <div className="aspect-square overflow-hidden relative w-full">
          <Image
            fill
            src={
              typeof data?.images?.[0]?.image === 'string'
                ? data?.images?.[0]?.image
                : typeof data?.images?.[0]?.image?.image ===
                  'string'
                  ? data?.images?.[0]?.image?.image
                  : null
            }
            alt={data?.title}
            className="object-contain transition-transform duration-500 ease-weighted"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, (max-width: 1536px) 20vw, 17vw"
            loading={priority ? 'eager' : 'lazy'}
            priority={priority}
          />
        </div>

        {data?.brand && (
          <div className="mt-4 body-4">
            {truncateText(data?.brand)}
          </div>
        )}
        <div className="text-sm sm:text-[0.75rem]">
          {truncateText(data?.title)}
        </div>

        <Suspense fallback={<div>Loading...</div>}>
          <div className="flex flex-row gap-1 sm:hidden">
            <Rating
              value={Math.floor(rating)}
              readOnly
              size="medium"
              sx={{ fontSize: '1.5rem' }}
              className="sm:hidden"
            />
            {data?.reviews?.length > 1
              ? `(${data?.reviews?.length})`
              : `(${data?.reviews?.length})`}{' '}
          </div>
        </Suspense>
        <div className="font-semibold">
          {formatPrice(data?.price)}
        </div>
      </div>
    </div>
  );
};

const ProductCard = memo(ProductCardComponent);

export default ProductCard;

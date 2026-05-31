'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, FreeMode } from 'swiper/modules';
import ProductCard from './ProductCard';
import type { Product } from '@/types';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';

interface ProductCarouselProps {
  products: Product[];
  autoplay?: boolean;
}

export default function ProductCarousel({
  products,
  autoplay = false,
}: ProductCarouselProps) {
  return (
    <Swiper
      modules={[Navigation, Autoplay, FreeMode]}
      spaceBetween={20}
      slidesPerView={1.2}
      freeMode
      navigation
      autoplay={autoplay ? { delay: 3200, disableOnInteraction: false } : false}
      breakpoints={{
        640: { slidesPerView: 2.2 },
        1024: { slidesPerView: 3.2 },
        1280: { slidesPerView: 4.2 },
      }}
      className="!pb-2"
    >
      {products.map((p) => (
        <SwiperSlide key={p.id} className="h-auto">
          <ProductCard product={p} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

'use client';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Image from "next/image";
import HeroContent from "./HeroContent";

const slides = [
  {
    id: 1,
    image: "/images/hero-image-1.png",
    alt: "Summer beach fashion",
    title: "Summer Starts Here",
    description: "Light fabrics. Fresh styles. Endless summer vibes.",
  },
  {
    id: 2,
    image: "/images/hero-image-2.png",
    alt: "Summer collection",
    title: "Discover Summer",
    description: "Find your perfect summer look today.",
  },
  {
    id: 3,
    image: "/images/hero-image-3.png",
    alt: "Tropical summer fashion",
    title: "Feel the Summer",
    description: "Fresh looks for sunny days and beautiful moments.",
  },
];

const Hero = () => {
    return (
      <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden my-5">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          slidesPerView={1}
          loop
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation
          className="w-full"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative h-[420px] w-full sm:h-[520px] lg:h-[650px]">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={slide.id === 1}
                  sizes="100vw"
                  className="object-cover object-center"
                />
                <HeroContent
                  title={slide.title}
                  description={slide.description}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    );
};

export default Hero;
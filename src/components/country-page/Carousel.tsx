'use client'
import { countries } from '../../constants/homeConstant';
import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/bundle';
import 'swiper/css/effect-coverflow';


const Carousel = () => {
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.swiper.autoplay.start();
    }
  }, []);

  return (
    <div className="relative max-w-[1440px] mx-auto py-36">
      <Swiper
        ref={swiperRef}
        effect={'coverflow'}
        grabCursor={true}
        // centeredSlides={true}
        // slidesPerView={3}
        centeredSlides={true}
        spaceBetween={-12}
        loop={true}
        pagination={{ clickable: true }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
          slideShadows: false,
        }}
        breakpoints={{
          0: {         // Mobile screens
            slidesPerView: 1,
          },
          640: {       // Tablet screens and above
            slidesPerView: 2,
          },
          1024: {      // Desktop screens and above
            slidesPerView: 3,
          },
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        modules={[Navigation, Autoplay, Pagination]}
        className="mySwiper"
      >
        {countries.map(({ image }, index) => (
          <SwiperSlide key={index} className="transition-all duration-300 ease-in-out">
            {({ isActive, isNext, isPrev }) => (
              <div className={`${isActive ? 'scale-125 z-10' : 'scale-75 blur-sm'} relative h-64 md:h-96`}>
                <Image
                  src={image}
                  alt={`Carousel Image ${index + 1}`}
                  // layout="fill"
                  objectFit="cover"
                  width={555}
                  height={0}
                  className={`rounded-lg w-[555px] h-[380px] object-cover`}
                />
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="swiper-button-prev absolute left-0 top-1/2 transform -translate-y-1/2 z-10  bg-opacity-50 rounded-full p-2">
      </div>
      <div className="swiper-button-next absolute right-0 top-1/2 transform -translate-y-1/2 z-10  bg-opacity-50 rounded-full p-2"></div>
      <style>{`
      .swiper-pagination{
      margin-top: 80px;
      bottom: -80px;
      }
      .swiper-pagination-bullet{
       background: white !important;
       opacity: 0.75;
      }
        .swiper-pagination-bullet-active{
       background: blue !important;
      }
      `}</style>
    </div>
  );
};

export default Carousel;
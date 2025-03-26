'use client';
import Image from 'next/image';
import styles from './style.module.scss';
import { useTransform, motion, useScroll } from 'framer-motion';
import { useRef } from 'react';

interface CardProps {
  i: number;
  title: string;
  description: string;
  buttonText: string;
  svgs: {
    topLeft: string;
    topRight: string;
    bottomLeft: string;
    bottomRight: string;
    largeRight: string;
  };
  progress: any;
  range: [number, number];
  targetScale: number;
}

const Card: React.FC<CardProps> = ({ i, title, description, buttonText, svgs, progress, range, targetScale }) => {
  const container = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={container} className={styles.cardContainer} >
      <motion.div
        style={{
          backgroundColor: '#FFFFFF',
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
          boxShadow: '4px 4px 32px 6px #3B65F533',
        }}
        className={styles.card + ' overflow-hidden relative'}
      >
        {/* Corner SVGs */}
        <Image
          src={svgs.topLeft}
          alt="top-left"
          width={120}
          height={120}
          className="absolute top-0 left-0 md:w-[120px] md:h-[120px] w-[70px] h-[70px]"
        />
        <Image
          src={svgs.topRight}
          alt="top-right"
          width={120}
          height={120}
          className="absolute top-0 right-0 md:w-[120px] md:h-[120px] w-[70px] h-[70px]"
        />
        <Image
          src={svgs.bottomLeft}
          alt="bottom-left"
          width={120}
          height={120}
          className="absolute bottom-0 left-0 md:w-[120px] md:h-[120px] w-[50px] h-[50px]"
        />
        <Image
          src={svgs.bottomRight}
          alt="bottom-right"
          width={120}
          height={120}
          className="absolute bottom-0 right-0 md:w-[120px] md:h-[120px] w-[50px] h-[50px]"
        />

        {/* Large Right SVG */}
       

        {/* Content */}
        <div className='flex md:flex-row flex-col md:justify-center items-center '>
        <div className="z-10 flex flex-col items-center p-4">
          <h2 className="text-start lg:text-3xl text-xl font-bold text-[#02347D]">{title}</h2>
          <p className="lg:text-base text-xs text-black mt-4 max-w-md">{description}</p>
          <button className="mt-6 border border-[#02347D] md:px-6 px-4 text-center w-full md:w-auto  lg:py-3 py-2 lg:text-base md:text-sm text-xs bg-white text-[#02347D] rounded-lg  transition">
            {buttonText}
          </button>
        </div>
        <Image
          src={svgs.largeRight}
          alt="large-right"
          width={550}
          height={500}
          className="lg:w-[550px] lg:h-[500px] md:w-[350px] md:h-[350px] w-full h-full "
        />

        </div>
      </motion.div>
    </div>
  );
};

export default Card;
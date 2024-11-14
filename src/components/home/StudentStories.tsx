'use client'
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import AliceCarousel from 'react-alice-carousel';
// import AliceCarousel, { RenderPrevButtonProps, RenderNextButtonProps } from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import StudentPic from '../../../public/image/student.png';
import StarIcon from '../../../public/vectors/star-icon.svg';
import Heading from './Heading';
import PlayIcon from '../../../public/vectors/playIcon.svg';
import DoubleCotIcon from '../../../public/vectors/doubleCotIcon.svg';
import CircleHighlighter from '../../../public/vectors/Circles.svg';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { useGetAllTestimonialsQuery } from '@/store/api/homeApi';

interface review {
    studentName: string,
    desc: string,
    studentPicUrl: string,
    amount: string,
    country: string,
    currentStudy: string,
    videoUrl: string,
}

const responsive = {
    0: { items: 1 },
    767: { items: 1 },
    1024: { items: 1 },
    1400: { items: 2 }
};
type ArrowProps = {
    isDisabled?: boolean;
    onClick?: () => void;
};
const CustomLeftArrow: React.FC<ArrowProps> = ({ isDisabled, onClick }) => {
    return (
        <button
            onClick={isDisabled ? undefined : onClick}
            className='custom-arrow left-arrow  ml-2 sm:ml-4'
            disabled={isDisabled}
            aria-label="Previous Slide"
        >
            <ArrowBackIos className='w-6 h-6 ml-2  text-[#DA00FF]' />
        </button>
    );
};

const CustomRightArrow: React.FC<ArrowProps> = ({ isDisabled, onClick }) => {
    return (
        <button
            onClick={isDisabled ? undefined : onClick}
            className='custom-arrow right-arrow mr-2 sm:mr-4'
            disabled={isDisabled}
            aria-label="Next Slide"
        >
            <ArrowForwardIos className='w-6 h-6 text-[#DA00FF]' />
        </button>
    );
};
export default function StudentStories() {
    const { data: studentReviews, isLoading } = useGetAllTestimonialsQuery(null)
    const [playingVideoIndex, setPlayingVideoIndex] = useState<number | null>(null);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
    const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);

    useEffect(() => {
        const handleFullScreenChange = () => {
            setIsFullScreen(!!document.fullscreenElement);
        };

        const handleResize = () => {
            setScreenWidth(window.innerWidth);
        };

        document.addEventListener('fullscreenchange', handleFullScreenChange);
        window.addEventListener('resize', handleResize);

        return () => {
            document.removeEventListener('fullscreenchange', handleFullScreenChange);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const handleVideoPlay = (index: number) => {
        if (playingVideoIndex !== null && playingVideoIndex !== index) {
            const currentVideoElement = document.getElementById(`video-${playingVideoIndex}`) as HTMLVideoElement | null;
            if (currentVideoElement) {
                currentVideoElement.pause();
            }
        }
        setPlayingVideoIndex(index);
    };

    const handleVideoPause = () => {
        setPlayingVideoIndex(null);
    };
    const carouselContent = studentReviews?.data?.map((item: review, index: number) => (
        <div key={index} className='relative overflow-hidden border-gradient h-[413px] w-full max-w-[570px] flex justify-between gap-6 items-center text-black p-3 mx-auto   mobile-carousel-item'>
            <div className='z-10 h-full relative w-[300px] cursor-pointer border border-neutral-200 rounded-lg transition-all'>
                <video
                    ref={(el: any) => videoRefs.current[index] = el}
                    id={`video-${index}`}
                    src={item.videoUrl}
                    className={`w-full h-full ${playingVideoIndex === index ? '' : 'blur-[1px]'} ${!isFullScreen ? "object-cover" : ""} rounded-lg`}
                    onPlay={() => handleVideoPlay(index)}
                    onPause={handleVideoPause}
                    controls={playingVideoIndex === index ? true : false}
                />
                {playingVideoIndex !== index && (
                    <div>
                        <Image
                            src={PlayIcon}
                            alt="play-icon"
                            className='absolute inset-0 m-auto cursor-pointer'
                            onClick={() => {
                                const video = document.getElementById(`video-${index}`) as HTMLVideoElement;
                                if (video.paused) {
                                    handleVideoPlay(index);
                                    video.play();
                                } else {
                                    handleVideoPause();
                                    video.pause();
                                }
                            }}
                        />
                        <div className='flex items-center text-base gap-1 absolute top-1 right-2'>
                            <span>4.8</span>
                            <Image src={StarIcon} alt='star-icon' />
                        </div>
                    </div>
                )}
            </div>
            <div className='flex flex-col justify-between gap-6 lg:max-w-[180px] max-w-[120px] md:max-w-52 h-full pb-3 pt-10 lg:pt-16'>
                <div className='flex flex-col gap-5'>
                    <div className='flex flex-col gap-4 text-center text-black'>
                        <Image src={DoubleCotIcon} alt="cots" />
                        <p className='text-sm lg:text-base text-start'>{item.desc}</p>
                    </div>
                    <div>
                        <div className='text-sm lg:text-base'>Loan amount</div>
                        <div className='text-gradient font-bold text-sm lg:text-base'>{item.amount}</div>
                    </div>
                </div>
                <div className='flex justify-between items-center gap-10'>
                    <div className='flex items-center gap-4'>
                        <Image width={1} height={1} src={item.studentPicUrl} alt='pic' className='rounded-full w-10 h-10 object-fill' />
                        <div className='flex flex-col'>
                            <p className='font-bold text-xs'>{item.studentName}</p>
                            <span className='text-[10px]'>Pursuing {item.currentStudy} from {item.country}</span>
                        </div>
                    </div>
                </div>
                <Image src={CircleHighlighter} alt='circle' className='absolute -bottom-20 right-0 h-[396px] w-[301px]' />
            </div>
        </div>
    ));

    return (
        <div className='pt-16 pb-10 px-4 sm:px-10 lg:px-20 mt-16 relative flex flex-col items-center'>
            <div className='text-center mb-16 animate__animated animate__fadeInUp'>
                <Heading startText={"Inspiring Stories of our"} endText={"Students"} />
            </div>
            <div className='w-full max-w-[1440px] relative flex flex-col items-center'>
                <div className='w-full max-w-[1216px]'>
                    <AliceCarousel
                        mouseTracking
                        items={carouselContent}
                        responsive={responsive}
                        // infinite
                        disableButtonsControls={screenWidth < 768}
                        renderPrevButton={({ isDisabled }) => (
                            <CustomLeftArrow isDisabled={isDisabled} onClick={() => { }} />
                        )}
                        renderNextButton={({ isDisabled }) => (
                            <CustomRightArrow isDisabled={isDisabled} onClick={() => { }} />
                        )}
                    />
                </div>
            </div>
            <style jsx global>{`
            @media (max-width: 767px) {
                    .mobile-carousel-item {
                        width: calc(100% - 20px) !important;
                    }

                    .mobile-gap-carousel .alice-carousel__stage-item {
                        padding: 0 10px;
                    }
                    
                    .mobile-gap-carousel .alice-carousel__stage {
                        padding: 0 10px;
                    }
                }
                .custom-arrow {
                    position: absolute;
                    top: 42%;
                    transform: translateY(-50%);
                    border: 1px solid #DA00FF;
                    border-radius: 50%;
                    width: 48px;
                    height: 48px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 10;
                    background-color: white;
                }

                .left-arrow {
                    left: 0;
                }

                .right-arrow {
                    right: 0;
                }
               .alice-carousel{
                   position: unset;
               }
            `}</style>
        </div>
    );
}

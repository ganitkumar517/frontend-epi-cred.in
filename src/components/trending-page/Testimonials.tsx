'use client'
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react'; import PlayIcon from '../../../public/vectors/playIcon.svg';
import DoubleCotIcon from '../../../public/vectors/doubleCotIcon.svg';
import CircleHighlighter from '../../../public/vectors/Circles.svg';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { useGetAllTestimonialsQuery } from '@/store/api/homeApi';
import StarIcon from '../../../public/vectors/star-icon.svg';
import RatingImage from '../../../public/explore-more/rating-star.svg'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

interface review {
    studentName: string,
    desc: string,
    studentPicUrl: string,
    amount: string,
    country: string,
    currentStudy: string,
    videoUrl: string,
}

export default function Testimonials() {
    const { data: studentReviews } = useGetAllTestimonialsQuery(null)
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

    const responsive = {
        0: { items: 1 },
        600: { items: 1 },
        1024: { items: 1 },
    };

    const studentsReviewList = [
        {
            studentPicUrl: '/explore-more/student-review/dinesh.svg',
            name: 'Dinesh',
            review: 'Epicred made the whole loan process simple and stress-free for my studies in UK. Their team was super supportive, and I’m really thankful for their help!',
            country: 'United Kingdom',
            loanAmount: '30 lakhs',
            university: 'Regent College',
        },
        {
            studentPicUrl: '/explore-more/student-review/amma-zaid.svg',
            name: 'Amma Zaid',
            review: 'Epicred made my loan process smooth and stress-free for studying at Parsons. They also guided me with scholarship options.',
            country: 'United States',
            loanAmount: '70 lakhs',
            university: 'Parsons School of Design',
        },
        {
            studentPicUrl: '/explore-more/student-review/annish.svg',
            name: 'Annish',
            review: 'Epicred made my study abroad loan process easy and smooth. Their team supported me at every step, and I’m really grateful for their help!',
            country: 'Ireland',
            loanAmount: '20 lakhs',
            university: 'Griffith College',
        },
        {
            studentPicUrl: '/explore-more/student-review/amarjeet-singh.svg',
            name: 'Amarjeet Singh',
            review: 'Epicred made my loan process smooth and stress-free for Canadore College, Canada. Their team was helpful and supportive at every step. I’m really happy with their service!',
            country: 'Canada',
            loanAmount: '18 lakhs',
            university: 'Canadore College',
        },
    ];


    const videoContent = studentReviews?.data?.slice(0, 1).map((item: review, index: number) => (
        <div key={index} className='relative overflow-hidden h-[453px] w-full max-w-[682px] flex justify-between gap-10 items-center text-black p-8 pr-6 pl-4 mx-auto'
            style={{
                borderRadius: '16px',
                borderTop: '8px solid #9800B2',
                background: 'linear-gradient(180deg, #01012F 0%, #003684 100%)'
            }}>
            <div className='z-10 h-full relative w-[300px] cursor-pointer rounded-lg transition-all'>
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
            <div className='flex flex-col text-white w-[300px] justify-between gap-8 h-full'>
                <div className='flex flex-col justify-between h-full gap-8'>
                    <div className='flex flex-col gap-8 text-center '>
                        <Image src={DoubleCotIcon} alt="cots" />
                        <p className='text-base text-start '>{item.desc}</p>
                    </div>
                    <div>
                        <div className='text-sm lg:text-base'>Loan amount</div>
                        <div className='text-gradient font-bold text-xl'>{item.amount}</div>
                    </div>
                </div>
                <div className='flex justify-between items-center gap-10 z-10'>
                    <div className='flex items-center gap-4'>
                        <Image width={40} height={40} src={item.studentPicUrl} alt='pic' className='rounded-full object-cover w-10 h-10' />
                        <div className='flex flex-col'>
                            <p className='font-bold '>{item.studentName}</p>
                            <span className='font-bold text-[#DA00FF]'>Pursuing {item.currentStudy} from {item.country}</span>
                        </div>
                    </div>
                </div>
                <Image src={CircleHighlighter} alt='circle' className='absolute -bottom-20 right-0 h-[396px] w-[301px]' />
            </div>
        </div>
    ));

    const carouselContent = studentsReviewList.map((item: any, index: number) => (
        <div className='w-[420px] h-[453px] mx-auto py-8 px-12 text-white flex flex-col gap-4 justify-between text-start' style={{
            borderRadius: '16px',
            borderTop: '8px solid #9800B2',
            background: 'linear-gradient(180deg, #01012F 0%, #003684 100%)'
        }}>
            <div className='flex flex-col gap-6'>
                <div className='flex flex-col gap-4 items-center'>
                    <Image width={80} height={80} src={item.studentPicUrl} alt='pic' className='rounded-full object-cover w-20 h-20' />
                    <p className='text-xl font-bold'>{item.name}</p>
                    <Image src={RatingImage} alt='rating-stars' />
                </div>
                <p className='text-sm text-justify leading-[21px]'>{item.review}</p>
            </div>
            <div className='flex flex-col gap-4'>
                <div className='flex items-center justify-between'>
                    <p className='text-sm text-white'>Country: <span className='text-sm text-[#DA00FF] font-bold'>{item.country}</span></p>
                    <p className='text-sm text-white'>Loan Amount: <span className='text-sm text-[#DA00FF] font-bold'>{item.loanAmount}</span></p>
                </div>
                <p className='text-sm text-white'>University/College: <span className='text-sm text-[#DA00FF] font-bold'>{item.university}</span></p>
            </div>
        </div>
    ))

    return (
        <div className='py-16 px-20 flex flex-col gap-8'>
            <div className='text-4xl font-bold text-center'>Trusted by 1,000+  <span className='text-gradient'>Indian Student</span></div>
            <p className='text-center'>Since 2023, EpiCred, India’s trusted education loan marketplace, connects students with the right lenders to help them save more. We simplify the process, offering no-collateral loans and negotiating the best deals—at no cost to you. Our goal is simple: no student should ever give up on their dreams due to financial challenges.</p>
            <div className='flex justify-between mx-auto gap-20'>
                <div>
                    {videoContent}
                </div>
                <div className='w-[500px] h-[500px]'>
                    <AliceCarousel
                        items={carouselContent}
                        responsive={responsive}
                        autoPlay={true}
                        autoPlayInterval={2000}
                        infinite={true}
                        disableDotsControls={false}
                        disableButtonsControls={true}
                        mouseTracking={true}
                    />
                </div>
            </div>
        </div>
    )
}

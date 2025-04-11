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
import ClaimFormDialog from './ClaimFormDialog';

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
    // const { data: studentReviews } = useGetAllTestimonialsQuery(null)
    const [playingVideoIndex, setPlayingVideoIndex] = useState<number | null>(null);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
    const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);

    const [isDialogOpen, setDialogOpen] = useState(false);

    const handleFormClose = () => {
        setDialogOpen(false);
    }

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
            name: "Annish D'Souza",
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


    // const videoContent = studentReviews?.data?.slice(0, 1).map((item: review, index: number) => (
    //     <div key={index} className='relative overflow-hidden h-[453px] w-full max-w-[682px] flex justify-between md:gap-10 gap-4 items-center text-black md:p-8 p-2 md:pr-6 md:pl-4 pl-2 pr-2 mx-auto'
    //         style={{
    //             borderRadius: '16px',
    //             borderTop: '8px solid #9800B2',
    //             background: 'linear-gradient(180deg, #01012F 0%, #003684 100%)'
    //         }}>
    //         <div className='z-10 h-full relative md:w-[300px] w-full cursor-pointer rounded-lg transition-all'>
    //             <video
    //                 ref={(el: any) => videoRefs.current[index] = el}
    //                 id={video-${index}}
    //                 src={item.videoUrl}
    //                 className={w-full h-full ${playingVideoIndex === index ? '' : 'blur-[1px]'} ${!isFullScreen ? "object-cover" : ""} rounded-lg}
    //                 onPlay={() => handleVideoPlay(index)}
    //                 onPause={handleVideoPause}
    //                 controls={playingVideoIndex === index ? true : false}
    //             />
    //             {playingVideoIndex !== index && (
    //                 <div>
    //                     <Image
    //                         src={PlayIcon}
    //                         alt="play-icon"
    //                         className='absolute inset-0 m-auto cursor-pointer'
    //                         onClick={() => {
    //                             const video = document.getElementById(video-${index}) as HTMLVideoElement;
    //                             if (video.paused) {
    //                                 handleVideoPlay(index);
    //                                 video.play();
    //                             } else {
    //                                 handleVideoPause();
    //                                 video.pause();
    //                             }
    //                         }}
    //                         priority
    //                     />
    //                     <div className='flex items-center text-base gap-1 absolute top-1 right-2'>
    //                         <span>5</span>
    //                         <Image src={StarIcon} alt='star-icon' priority />
    //                     </div>
    //                 </div>
    //             )}
    //         </div>
    //         <div className='flex flex-col text-white md:w-[300px] w-1/2 justify-between gap-8 h-full'>
    //             <div className='flex flex-col justify-between h-full gap-8'>
    //                 <div className='flex flex-col gap-8 text-center mt-4 md:mt-0'>
    //                     <Image src={DoubleCotIcon} alt="cots" priority />
    //                     <p className='md:text-base text-xs text-start '>{item.desc}</p>
    //                 </div>
    //                 <div>
    //                     <div className='text-[10px] md:text-sm lg:text-base'>Loan amount</div>
    //                     <div className='text-gradient font-bold md:text-xl text-xs'>{item.amount}</div>
    //                 </div>
    //             </div>
    //             <div className='flex justify-between items-center gap-10 z-10'>
    //                 <div className='flex items-center md:gap-4 gap-1'>
    //                     <Image width={40} height={40} src={item.studentPicUrl} alt='pic' priority className='rounded-full object-cover md:w-10 md:h-10 h-6 w-6' />
    //                     <div className='flex flex-col md:text-base text-[8px]'>
    //                         <p className='font-bold '>{item.studentName}</p>
    //                         <span className='font-bold text-[#DA00FF]'>Pursuing {item.currentStudy} from {item.country}</span>
    //                     </div>
    //                 </div>
    //             </div>
    //             <Image src={CircleHighlighter} alt='circle' priority className='absolute -bottom-20 right-0 h-[396px] w-[301px]' />
    //         </div>
    //     </div>
    // ));

    const carouselContent = studentsReviewList.map((item: any, index: number) => (
        <div className='xl:max-w-[420px] lg:mx-auto md:max-w-[682px] max-w-[420px] h-[453px] py-8 mx-4 lg:px-12 px-4 text-white flex flex-col gap-4 justify-between text-start' style={{
            borderRadius: '16px',
            borderTop: '8px solid #9800B2',
            background: 'linear-gradient(180deg, #01012F 0%, #003684 100%)'
        }}>
            <div className='flex flex-col gap-6'>
                <div className='flex flex-col gap-4 items-center'>
                    <Image width={80} height={80} src={item.studentPicUrl} alt='pic' priority className='rounded-full object-cover w-20 h-20' />
                    <p className='text-xl font-bold'>{item.name}</p>
                    <Image src={RatingImage} alt='rating-stars' priority />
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
        <div className='py-10 lg:py-16 px-4 lg:px-20 flex flex-col gap-8'>
            <div className='md:text-4xl text-2xl font-bold text-center'>Trusted by 1,000+  <span className='text-gradient'>Indian Student</span></div>
            <p className='text-center text-[10px] md:text-base'>Since 2023, EpiCred, India’s trusted education loan marketplace, connects students with the right lenders to help them save more. We simplify the process, offering no-collateral loans and negotiating the best deals—at no cost to you. Our goal is simple: no student should ever give up on their dreams due to financial challenges.</p>
            {screenWidth >= 1440 ? (
                <div className='hidden xl:flex justify-between mx-auto gap-20'>
                    {/* <div>
                        {videoContent}
                    </div> */}
                    <div className='w-[500px] h-[500px]'>
                        <AliceCarousel
                            items={carouselContent}
                            responsive={responsive}
                            // autoPlay={true}
                            // autoPlayInterval={2000}
                            // infinite={true}
                            disableDotsControls={false}
                            disableButtonsControls={true}
                            mouseTracking
                        />
                    </div>
                </div>
            ) : (
                <div className='xl:hidden'>
                    <div className='min-w-[290px] mx-auto'>
                        <AliceCarousel
                            items={carouselContent}
                            responsive={responsive}
                            // autoPlay={true}
                            // autoPlayInterval={2000}
                            // infinite={true}
                            disableButtonsControls={true}
                            mouseTracking
                        />
                    </div>
                </div>
            )}
            <div className='flex justify-center items-center flex-col gap-6 mt-6'>
                <p className='md:text-2xl text-sm font-bold'>Ready to Fund Your Dream Education?</p>
                <button
                 onClick={() => setDialogOpen(true)}
              style={{
                background: "linear-gradient(180deg, #390342 0%, #021339 100%)",
              }}
              className="relative   flex h-[50px] max-w-64 px-8 font-bold self-center items-center justify-center rounded-full overflow-hidden text-white shadow-2xl transition-all 
               before:absolute before:h-0 before:w-0 before:rounded-full before:bg-transparent before:duration-500 before:ease-out 
               hover:shadow-purple-600 hover:before:h-56 hover:before:w-64 hover:before:bg-[linear-gradient(90deg,#da00ff,#4479ce)]"
            >
              <span className="relative z-10">Get Free loan Advice</span>
            </button>
                {isDialogOpen && (
                    <ClaimFormDialog
                        isShow={isDialogOpen}
                        onClose={handleFormClose}
                        prize={"Apply Now 2"}
                        leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
                         onClickName="Education loan page-Apply-Now-testimonials"
                    />
                )}
            </div>
        </div>
    )
}
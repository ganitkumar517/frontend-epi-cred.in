'use client'
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react'; import PlayIcon from '../../../public/vectors/playIcon.svg';
import RatingImage from '../../../public/explore-more/rating-star.svg'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Heading from '../home/Heading';
interface review {
    studentName: string,
    desc: string,
    studentPicUrl: string,
    amount: string,
    country: string,
    currentStudy: string,
    videoUrl: string,
    flag: string
}

export default function StudentTestimonials() {
    const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);

    const responsive = {
        0: { items: 1 },
        600: { items: 2 },
        1024: { items: 2 },
    };


    const studentsReviewList = [
        {
            studentPicUrl: '/home/testimonials/dinesh.svg',
            name: 'Dinesh',
            review: 'I always dreamed of studying abroad, but financing my education felt like an impossible hurdle. I didn’t have any collateral to secure a loan, and even though my academics were strong, my financial situation wasn’t stable enough to fund my studies on my own. At one point, I genuinely felt like giving up. Every bank I approached either asked for collateral or complicated documentation that I couldn’t provide. Then, I came across EpiCred. Their team assured me that a collateral-free loan was possible and guided me through the entire process with clarity. They broke down my options, helped me understand the requirements, and even took care of my documentation. What once felt like an impossible dream is now my reality. I’m studying at Regent College, and it’s all thanks to EpiCred. I can’t express how grateful I am for their support.',
            country: 'Canada',
            flag: '/home/testimonials/country/canada.svg',
            loanAmount: '30 Lakhs',
            university: 'Regent College',
        },
        {
            studentPicUrl: '/home/testimonials/amma-zaid.svg',
            name: 'Amma Zaid',
            review: 'Hey, I’m Amma Zaid. Let me tell you, deciding on an educational loan isn\'t easy. I spent days researching, comparing rates, and feeling lost in the sea of information. EpiCred stood out because they didn\'t just offer loans. They offered clarity and reassurance. The team answered every question patiently. I received a huge amount of 70 lakhs that has helped release the financial burden on me. Thank you, EpiCred!',
            country: 'United States',
            flag: '/home/testimonials/country/usa.svg',
            loanAmount: '70 Lakhs',
            university: 'Parsons School Of Design',
        },
        {
            studentPicUrl: '/home/testimonials/annish.svg',
            name: "Annish D'Souza",
            review: "Taking an educational loan was one of the scariest choices I ever made. I can still recall how unsure I was about my future, wondering if I could ever afford to follow my dreams. EpiCred was a lifesaver, like a beacon of hope. Their team offered me financial aid and empathized with my fears, walking me through each step with care and compassion. I'm really grateful to the EpiCred team. I'm currently enrolled at my dream university and confident that my future is in safe hands.",
            country: 'Ireland',
            flag: '/home/testimonials/country/ireland.svg',
            loanAmount: '20 Lakhs',
            university: 'Griffith College',
        },
        {
            studentPicUrl: '/home/testimonials/amisha.svg',
            name: 'Amisha Charak',
            review: 'I am Amisha. When I first considered taking an educational loan, I was overwhelmed by the options and worried about making the wrong choice. EpiCred changed my perspective completely. Their personalized approach made me feel valued from the first consultation. They patiently explained each detail and alleviated my concerns. This helped me choose the best financial plan for my studies, and I got 30 Lakhs as an education loan. I am now studying at the University of Bolton. Today, I can proudly say that EpiCred not only funded my education but also supported me emotionally through the entire process.',
            country: 'United Kingdom',
            flag: '/home/testimonials/country/uk.svg',
            loanAmount: '30 Lakhs',
            university: 'University Of Bolton',
        },
        {
            studentPicUrl: '/home/testimonials/ramandeep.svg',
            name: 'Ramandeep Kaur',
            review: "Selecting EpiCred for my student loan was seriously the a good decision. At first, I was kind of on the fence, unsure if I could handle the money side of things. When I started looking, I was totally puzzled by all the confusing stuff like collateral vs. non-collateral loans, interest rates, repayment schedules, and an endless list of paperwork. I was totally lost! But from the first time I called EpiCred, their experts were totally professional and friendly, which totally put my nerves at ease. They took the time to explain everything, figured out what kind of loan was best for me, and even helped me get my paperwork in order without any hassle. Thanks to EpiCred, with a loan of 30 lakhs, I'm now pursuing my dreams with financial security and peace of mind, without the overwhelming stress I initially felt.",
            country: 'United States',
            flag: '/home/testimonials/country/usa.svg',
            loanAmount: '30 Lakhs',
            university: 'University Of Bedfordshire',
        },
    ];


    const carouselContent = studentsReviewList.map((item: any, index: number) => (
        <div className={`xl:max-w-[570px] lg:mx-auto md:max-w-[682px] border-content max-w-[420px] h-auto p-4 lg:p-6 mx-4  flex flex-col gap-4 justify-between text-start border border-[#C5D5F0]`} style={{
            borderRadius: '24px',
        }}>
            <div className='flex flex-col gap-6'>
                <div className='flex justify-between items-center'>
                    <div className='flex gap-4 items-center'>
                        <Image width={64} height={64} src={item.studentPicUrl} alt='pic' priority className='rounded-full object-cover lg:w-16 lg:h-16 md:h-9 md:w-9 h-6 w-6' />
                        <p className='text-xs md:text-sm lg:text-xl font-bold text-black'>{item.name}</p>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <p className='text-[10px] md:text-xs lg:text-base'>Loan Amount</p>
                        <p className={`text-xs md:text-sm lg:text-xl text-blue-500 heading font-bold`}>₹ {item.loanAmount}</p>
                    </div>
                </div>
                <hr className='border border-[#C5D5F0]' />
                <p className='text-justify h-28 text-xs md:text-sm lg:text-base'> I’m Amisha, and EpiCred completely changed my education loan journey. With their patient guidance and personalized support, I secured a 30 Lakh loan and am now studying at the University of Bolton. EpiCred not only funded my education but also supported me every step of the way.</p>
                <hr className='border border-[#C5D5F0]' />
                <div className='flex justify-between gap-4'>
                    <div className='flex flex-col gap-2'>
                        <p className='text-[10px] md:text-xs lg:text-base'>University</p>
                        <p className={`text-xs md:text-sm lg:text-xl text-blue-500 heading font-bold`}>{item.university}</p>
                    </div>
                    <Image width={80} height={60} src={item.flag} alt='pic' priority className='rounded-xl lg:w-20 lg:h-[60px] md:w-16 md:h-12 h-7 w-9 object-cover ' />
                </div>
            </div>

        </div>
    ))

    return (
        <div className='py-10 lg:py-16 px-4 lg:px-20 flex flex-col gap-8'>
            <h2 className='lg:text-3xl md:text-2xl text-base font-bold text-center'>Trusted by 1,000+  <h2 className='text-gradient ml-2 inline'>Indian Students</h2></h2>
            <p className='text-center text-[10px] md:text-base'>Since 2023, EpiCred, India’s trusted education loan marketplace, connects students with the right lenders to help them save more. We simplify the process, offering no-collateral loans and negotiating the best deals—at no cost to you. Our goal is simple: no student should ever give up on their dreams due to financial challenges.</p>
            <div className='py-6'>
                <div className='min-w-full mx-auto'>
                    <AliceCarousel
                        items={carouselContent}
                        responsive={responsive}
                        // autoPlay={true}
                        // autoPlayInterval={2000}
                        infinite={true}
                        disableButtonsControls={false}
                        mouseTracking
                        renderPrevButton={() => (
                            <button
                                className="absolute -bottom-10 xl:left-20 md:left-4 bg-white  border border-gray-300 xl:w-20 xl:h-20 md:h-12 md:w-12 h-9 w-9 rounded-full flex items-center justify-center hover:bg-gray-100"
                            >
                                <ArrowBackIcon />
                            </button>
                        )}
                        renderNextButton={() => (
                            <button
                                className="absolute -bottom-10 xl:left-48 md:left-24 left-14 bg-blue-500  border border-gray-300 xl:w-20 xl:h-20 md:h-12 md:w-12 h-9 w-9  rounded-full flex items-center justify-center hover:bg-blue-400"
                            >
                                <ArrowForwardIcon className='text-white' />
                            </button>
                        )}
                    />
                </div>
            </div>
            <style>{`
            .alice-carousel__stage-item.__active:not(.__target) .heading {
                color: #DA00FF;
               
            }
            .alice-carousel__stage-item.__active:not(.__target) .border-content {
                border: 1px solid #F4B0FF;
            }
            `}</style>
        </div>
    )
}
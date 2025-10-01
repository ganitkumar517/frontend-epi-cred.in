'use client'
import Image from 'next/image';
import React, { useState } from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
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

export default function StudentTestimonialsCommon() {

    const responsive = {
        0: { items: 1 },
        600: { items: 2 },
        1024: { items: 2 },
    };


    const studentsReviewList = [
        {
            studentPicUrl: '/home/testimonials/dinesh.webp',
            name: 'Dinesh',
            review: (
                <>
                    I always dreamed of studying abroad, but financing felt impossible. Without collateral and with an unstable financial situation, every bank I approached turned me away with complex requirements. I was on the verge of giving up when I found <b>EpiCred</b>. Thanks to their support, I’m now studying at <b>Regent College</b>, what once felt like an impossible dream is my reality.
                </>
            ),
            country: 'Canada',
            flag: '/home/testimonials/country/canada.svg',
            loanAmount: '30 Lakhs',
            university: 'Regent College',
        },
        {
            studentPicUrl: '/home/testimonials/amma-zaid.webp',
            name: 'Amma Zaid',
            review: (
                <>
                    Hey, I’m <b>Amma Zaid</b>. Choosing an education loan wasn’t easy. I spent days researching and feeling lost. <b>EpiCred</b> stood out with their clarity and support, patiently answering all my questions. With their help, I secured <b>70 lakhs</b> and eased my financial burden. Thank you, <b>EpiCred</b>!
                </>
            ),
            country: 'United States',
            flag: '/home/testimonials/country/usa.svg',
            loanAmount: '70 Lakhs',
            university: 'Parsons School Of Design',
        },
        {
            studentPicUrl: '/home/testimonials/annish.webp',
            name: "Annish D'Souza",
            review: (
                <>
                    Taking an education loan felt overwhelming, but <b>EpiCred</b> made it simple and supportive. They guided me with care, eased my fears, and today I’m studying at my dream university with confidence in my future.
                </>
            ),
            country: 'Ireland',
            flag: '/home/testimonials/country/ireland.svg',
            loanAmount: '20 Lakhs',
            university: 'Griffith College',
        },
        {
            studentPicUrl: '/home/testimonials/amisha.webp',
            name: 'Amisha Charak',
            review: (
                <>
                    I am <b>Amisha</b>. When I first considered taking an educational loan, I was overwhelmed by the options and worried about making the wrong choice. <b>EpiCred</b> changed my perspective completely. Their personalized approach made me feel valued from the first consultation. This helped me choose the best financial plan for my studies, and I got <b>30 Lakhs</b> as an education loan. I am now studying at the <b>University of Bolton</b>.
                </>
            ),
            country: 'United Kingdom',
            flag: '/home/testimonials/country/uk.svg',
            loanAmount: '30 Lakhs',
            university: 'University Of Bolton',
        },
        {
            studentPicUrl: '/home/testimonials/ramandeep.webp',
            name: 'Ramandeep Kaur',
            review: (
                <>
                    Choosing <b>EpiCred</b> for my student loan was the best decision. Their friendly experts guided me through confusing options, handled all paperwork, and helped me secure <b>30 lakhs</b>. Now, I’m pursuing my dreams with complete financial security.
                </>
            ),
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
                <p className='text-justify h-28 text-xs md:text-sm lg:text-base'>{item.review}</p>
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
            <div className='py-16'>
                <div className='min-w-full mx-auto'>
                    <AliceCarousel
                        items={carouselContent}
                        responsive={responsive}
                        // autoPlay={true}
                        // autoPlayInterval={2000}
                        infinite={true}
                        disableButtonsControls={false}
                        mouseTracking
                        disableDotsControls={true}
                        renderPrevButton={() => (
                            <button
                                className="absolute -bottom-10 xl:-bottom-20 md:-bottom-14 xl:left-10 md:left-4 bg-white  border border-gray-300 xl:w-20 xl:h-20 md:h-12 md:w-12 h-9 w-9 rounded-full flex items-center justify-center hover:bg-gray-100"
                            >
                                <ArrowBackIcon />
                            </button>
                        )}
                        renderNextButton={() => (
                            <button
                                className="absolute -bottom-10 xl:-bottom-20 md:-bottom-14 xl:left-40 md:left-24 left-14 bg-blue-500  border border-gray-300 xl:w-20 xl:h-20 md:h-12 md:w-12 h-9 w-9  rounded-full flex items-center justify-center hover:bg-blue-400"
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
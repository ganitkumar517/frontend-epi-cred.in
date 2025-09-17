'use client'
import Image from 'next/image';
import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Heading from './Heading';
import StarIcon from '@mui/icons-material/Star';
import StarHalfIcon from '@mui/icons-material/StarHalf';
import StarBorderIcon from '@mui/icons-material/StarBorder';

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

export default function PartnerSuccessStory() {

    const responsive = {
        0: { items: 1 },
        600: { items: 2 },
        1024: { items: 2 },
    };

    // You can add more reviews here as needed
    const studentsReviewList = [
        {
            logo: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758023467/nidhi_sf6wx9.webp',
            name: 'Nidhii Vishnoi',
            designation: 'Founder & Director, Irizpro',
            reviewTopic: '“Seamless Fee Management”',
            rating: 4.5,
            review: (
                <>
                    Partnering with Epicred helped us remove financial barriers for our students. With flexible EMI options, we saw a 30% increase in admissions and a significant improvement in on-time fee collections.
                </>
            ),
            date: '15.09.2025',
        },
        {
            logo: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758023524/amit_ruc1do.webp',
            name: 'Rahul Sharma',
            designation: 'Director, Zenith Coaching',
            reviewTopic: '“Game-Changer for Admissions”',
            rating: 4.5,
            review: (
                <>
                    We struggled with parents dropping out due to fees. With Epicred, our enrollments grew by 30% in just 2 months!
                </>
            ),
            date: '21.05.2024',
        },
        {
            logo: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758023541/priya_b8zixd.webp',
            name: 'Priya Mehta',
            designation: 'Principal, Bright Future Academy',
            reviewTopic: '“Parents Love the Flexibility”',
            rating: 4.5,
            review: (
                <>
                    Epicred’s No-Cost EMI removed the biggest barrier for families. Students continue their studies stress-free, and we get fees upfront.
                </>
            ),
            date: '22.07.2025',
        },
    ];

    // Helper to render stars based on rating
    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating - fullStars >= 0.5;
        const totalStars = 5;

        for (let i = 0; i < fullStars; i++) {
            stars.push(<StarIcon key={`star-full-${i}`} className='text-[#4EA62F]' />);
        }
        if (hasHalfStar) {
            stars.push(<StarHalfIcon key="star-half" className='text-[#4EA62F]' />);
        }
        for (let i = stars.length; i < totalStars; i++) {
            stars.push(<StarBorderIcon key={`star-border-${i}`} className='text-gray-300' />);
        }
        return stars;
    };

    const carouselContent = studentsReviewList.map((item: any, index: number) => (
        <div className='py-6' key={index}>
            <div

                className={`xl:max-w-[480px] lg:mx-auto md:max-w-[480px] max-w-[420px] h-auto p-4 lg:p-6 mx-4  flex flex-col gap-4 justify-between text-start `}
                style={{
                    borderRadius: '24px',
                    boxShadow: '0 4px 24px 0 rgba(68, 121, 206, 0.25)'
                }}
            >
                <div className='flex flex-col gap-6'>
                    <div className='flex justify-between items-center'>
                        <div className='flex gap-4 items-center w-full'>
                            <Image width={64} height={64} src={item.logo} alt='pic' priority className='rounded-full object-cover lg:w-16 lg:h-16 md:h-9 md:w-9 h-6 w-6' />
                            <div className='flex justify-between w-full'>
                                <div className='flex flex-col gap-2'>
                                    <p className='text-sm font-bold text-black'>{item.name}</p>
                                    <p className='text-sm'>{item.designation}</p>
                                </div>
                                <div className="flex">
                                    {renderStars(item.rating)}
                                </div>
                            </div>
                        </div>
                    </div>
                    <hr className='border border-[#C5D5F0]' />
                    <p className='font-bold text-sm md:text-base'>{item.reviewTopic}</p>
                    <p className='text-justify h-24 text-xs md:text-sm lg:text-base'>{item.review}</p>
                    <hr className='border border-[#C5D5F0]' />
                    <div className='flex justify-between gap-4'>
                        <div className='flex flex-col gap-2'>
                            <p className='text-[10px] md:text-xs lg:text-base'>{item.date}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ));

    return (
        <div className='lg:gap-16 gap-6 py-6 lg:py-12 md:gap-12 md:py-12 flex flex-col'>
            <Heading startText='Partner Success ' endText=' Stories' />
            <div>
                <div className='max-w-6xl mx-auto'>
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
                                className="absolute lg:-top-[90px] md:-top-[74px] top-full md:right-28 right-16  rounded-full flex items-center justify-center"
                            >
                                <ArrowBackIcon className='text-secondary-75 hover:text-[#9D51FF]' />
                            </button>
                        )}
                        renderNextButton={() => (
                            <button
                                className="absolute lg:-top-[90px] md:-top-[74px] top-full md:right-10 right-4  rounded-full flex items-center justify-center"
                            >
                                <ArrowForwardIcon className='hover:text-[#9D51FF]' />
                            </button>
                        )}
                    />
                </div>
            </div>
        </div>
    )
}
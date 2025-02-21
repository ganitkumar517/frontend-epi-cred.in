import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function BannerPage() {
    return (
        <>
            <Head>
                <link
                    rel="preload"
                    href="https://res.cloudinary.com/dydvnnl6r/image/upload/q_auto,f_auto,h_272,w_300/explore-more/guxmmqro4uldcyb1bhgw.png"
                    as="image"
                />
            </Head>
            <div className='flex gap-7 lg:gap-32 flex-col lg:pb-28 pb-9 border-t border-neutral-300'>
                <div className='flex flex-col lg:flex-row justify-between lg:px-20 md:px-6 px-4 pt-12 lg:pt-16'>
                    <div className='flex gap-5 ld:gap-12 flex-col lg:max-w-[700px]'>
                        <div>
                            <h1 className='md:text-[55px] text-[26px] xs:text-[28px] tracking-tight text-center lg:text-start font-bold md:leading-[60px] ' style={{
                                lineHeight: '1.2',
                                fontSize: 'clamp(26px, 8vw, 55px)', // Adjust the size smoothly for mobile devices
                            }}>We make Education Loans <br className='xs:block hidden md:hidden' />  Easy & Transparent </h1>
                            <h2 className='text-gradient md:text-[40px] text-xl text-center lg:text-start  md:leading-[60px]' style={{
                                lineHeight: '1.2',
                                fontSize: 'clamp(22px, 6vw, 40px)', // Adjust the size smoothly for mobile devices
                            }}>From Application to Approval</h2>
                        </div>
                        <p className='text-secondary-100 font-bold text-sm md:text-xl text-center lg:text-start'>Find the best ed loans for students and working professionals starting at 9.25%</p>
                        <button className='hidden lg:block rounded-full px-8 max-w-64 font-bold text-white py-3' style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }} onClick={() => window.location.href = "/education-loan-eligibility-checker"}>Check loan eligibility</button>
                    </div>
                    <div className='mt-[61px] lg:mt-0 flex  flex-col items-center gap-8' >
                        <Image src={"https://res.cloudinary.com/dydvnnl6r/image/upload/v1740131665/explore-more/guxmmqro4uldcyb1bhgw.png"} width={500} height={432} alt='banner-image' priority placeholder="blur" blurDataURL="https://res.cloudinary.com/dydvnnl6r/image/upload/v1740131665/explore-more/guxmmqro4uldcyb1bhgw.png" className='hidden md:block' />
                        <Image src={"https://res.cloudinary.com/dydvnnl6r/image/upload/q_auto,f_auto,h_272,w_300/explore-more/guxmmqro4uldcyb1bhgw.png"} width={300} height={272} alt='banner-image' priority placeholder="blur" blurDataURL="https://res.cloudinary.com/dydvnnl6r/image/upload/q_auto,f_auto,h_272,w_300/explore-more/guxmmqro4uldcyb1bhgw.png" className='block md:hidden' />

                        <Link href="/education-loan-eligibility-checker" aria-label="Check loan eligibility">
                            <button
                                className="lg:hidden rounded-full px-8 max-w-64 font-bold text-white py-3 transition-transform hover:scale-105"
                                style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}
                            >
                                Check loan eligibility
                            </button>
                        </Link>
                    </div>
                </div>
                <div className='px-4 md:px-28 grid grid-cols-2 lg:grid-cols-4 justify-between lg:gap-16 gap-2'>
                    <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Payback tenure of 8-15 years</button>
                    <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Loan approval in 48 hours</button>
                    <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Save upto 8-10 lakhs</button>
                    <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Unsecured loans upto INR 1.5 Cr</button>

                </div>
            </div>
        </>
    )
}

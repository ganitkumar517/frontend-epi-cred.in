import Image from 'next/image'
import React from 'react'
export default function Banner() {
    const imagesData = [
        { src: '/about/banner/img1.svg', className: 'bg-primary-75 rounded-3xl overflow-hidden w-[80px] md:w-[120px] mb-4 h-[180px] md:h-[220px] relative' },
        { src: '/about/banner/img2.svg', className: 'bg-[#7CE06B] rounded-3xl overflow-hidden w-[80px] md:w-[120px] mb-4 h-[156px] md:h-[196px] relative' },
        { src: '/about/banner/img3.svg', className: 'bg-[#F6D085] rounded-3xl overflow-hidden w-[80px] md:w-[120px] mb-4 h-[100px] md:h-[140px] relative' },
        { src: '/about/banner/img4.svg', className: 'bg-[#FB9FE7] rounded-3xl overflow-hidden w-[80px] md:w-[120px] mb-4 h-[100px] md:h-[140px] relative' },
        { src: '/about/banner/img5.svg', className: 'bg-[#4074D8] rounded-3xl overflow-hidden w-[80px] md:w-[120px] mb-4 h-[156px] md:h-[196px] relative' },
        { src: '/about/banner/img6.svg', className: 'bg-gray-300 rounded-3xl overflow-hidden w-[80px] md:w-[120px] mb-4 h-[180px] md:h-[220px] relative' }
    ];
    return (
        <div>
            <section className="py-4 px-6 md:py-6 md:px-12 xl:px-24 flex flex-col lg:flex-row justify-between items-center bg-white" style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
                <div className="mb-6 lg:mb-0 text-center lg:text-left">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-[#02347D]">Your Trusted Partner In</h1>
                    <p className="text-gradient text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                        Educational <br />Finance
                    </p>
                </div>
                <div className="flex items-center justify-center gap-4 mt-8 max-w-[500px] ">
                    <div className={`${imagesData[0].className}`}>
                        <Image src={imagesData[0].src} alt={`Banner Image`} width={120} height={120} className='absolute bottom-0' />
                    </div>
                    <div>
                        <div className={`${imagesData[1].className}`}>
                            <Image src={imagesData[1].src} alt={`Banner Image`} width={120} height={120} className='absolute bottom-0' />
                        </div>
                        <div className={`${imagesData[2].className}`}>
                            <Image src={imagesData[2].src} alt={`Banner Image`} width={120} height={120} className='absolute bottom-0' />
                        </div>
                    </div>
                    <div>
                        <div className={`${imagesData[3].className}`}>
                            <Image src={imagesData[3].src} alt={`Banner Image`} width={120} height={120} className='absolute bottom-0' />
                        </div>
                        <div className={`${imagesData[4].className}`} style={{ background: 'linear-gradient(180deg, #4074D8 100%, #4074D8 10%)' }}>
                            <Image src={imagesData[4].src} alt={`Banner Image`} width={120} height={120} className='absolute bottom-0' />
                        </div>
                    </div>
                    <div className={`${imagesData[5].className}`} style={{ background: 'linear-gradient(180deg, #000000 10%, #999999 100%)' }}>
                        <Image src={imagesData[5].src} alt={`Banner Image`} width={120} height={120} className='absolute bottom-0' />
                    </div>
                </div>
            </section>
        </div>
    )
}

import Image from 'next/image'
import React from 'react'
export default function Banner() {
    const imagesData = [
        { src: '/about/banner/img1.svg', className: 'bg-primary-75 rounded-3xl overflow-hidden w-[120px] mb-4 h-[220px] relative' },
        { src: '/about/banner/img2.svg', className: 'bg-[#7CE06B] rounded-3xl overflow-hidden w-[120px] mb-4 h-[196px] relative' },
        { src: '/about/banner/img3.svg', className: 'bg-[#F6D085] rounded-3xl overflow-hidden w-[120px] mb-4 h-[140px] relative' },
        { src: '/about/banner/img4.svg', className: 'bg-[#FB9FE7] rounded-3xl overflow-hidden w-[120px] mb-4 h-[140px] relative' },
        { src: '/about/banner/img5.svg', className: 'bg-[#4074D8] rounded-3xl overflow-hidden w-[120px] mb-4 h-[196px] relative' },
        { src: '/about/banner/img6.svg', className: 'bg-gray-300 rounded-3xl overflow-hidden w-[120px] mb-4 h-[220px] relative' }
    ];
    return (
        <div>
            <section className="py-2 px-24 flex justify-between items-center bg-white " style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            
                <div className=' '>
                    <h1 className="text-3xl font-bold  mb-3 text-[#02347D]">Your Trusted Partner In</h1>
                    <p className='text-gradient text-gradient  text-[74px] font-bold leading-[66px]'>Educational <br/>Finance</p>
                </div>
                <div className="flex items-center gap-4 mt-8 w-[500px] ">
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

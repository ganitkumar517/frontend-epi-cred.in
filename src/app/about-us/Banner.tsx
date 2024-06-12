import Image from 'next/image'
import React from 'react'
import BannerImage from '../../../public/about/banner/banner-image.png'
export default function Banner() {
    return (
        <div>
            <section className="py-4 px-24 flex justify-between items-center bg-primary-300">
                <div>
                    <h1 className="text-4xl font-bold text-white mb-4">Your Trusted Partner In</h1>
                    <span className='text-warning-300 text-5xl font-bold leading-[58px]'>Educational Finance</span>
                </div>
                <div >
                    <Image src={BannerImage} alt={`Banner Image`} width={450} height={450} />
                </div>
            </section>
        </div>
    )
}

import React from 'react';
import Image from 'next/image';

export default function Banner() {
    const imagesData = [
        { src: '/about/banner/img1.svg', className: 'bg-gray-300 rounded-10 w-[120px] mb-2 h-[220px] my-[50%]' },
        { src: '/about/banner/img2.svg', className: 'bg-gray-300 rounded-10 w-[120px] mb-2 h-[196px] ' },
        { src: '/about/banner/img3.svg', className: 'bg-gray-300 rounded-10 w-[120px] mb-2 h-[140px] ' },
        { src: '/about/banner/img4.svg', className: 'bg-gray-300 rounded-10 w-[120px] mb-2 h-[140px] ' },
        { src: '/about/banner/img5.svg', className: 'bg-gray-300 rounded-10 w-[120px] mb-2 h-[196px] ' },
        { src: '/about/banner/img6.svg', className: 'bg-gray-300 rounded-10 w-[120px] mb-2 h-[220px] ' }
    ];

    return (
        <section className="text-white text-center py-20 banner-section">
            <div>
                <h1 className="text-4xl font-bold">Your Trusted Partner In</h1>
                <span id="edu-fin">Educational Finance</span>
            </div>
            <div className="columns-4 gap-4 mt-8 w-[500px] ">
                {imagesData.map((imageData, index) => (
                    <div key={index} className={`${imageData.className}`}>
                        <Image src={imageData.src} alt={`Banner Image`} width={120} height={120} className='' />
                    </div>
                ))}
            </div>
        </section>
    );
}

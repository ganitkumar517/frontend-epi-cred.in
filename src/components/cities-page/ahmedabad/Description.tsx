import Image from 'next/image'
import React from 'react'

interface DescriptionProps {
    title: string;
    highlightedText: string;
    description: string;
    imageSrc: string;
    imageAlt?: string;
}

const Description: React.FC<DescriptionProps> = ({
    title,
    highlightedText,
    description,
    imageSrc,
    imageAlt = ''
}) => {
    return (
        <div
            className='flex flex-col gap-6 lg:mx-20 md:mx-10 px-4 '
            style={{ background: 'linear-gradient(180deg, #EAFAFF 0%, #FFFFFF 100%)' }}
        >
            <div className='flex flex-col xl:flex-row justify-center items-center  py-4 px-2 gap-9'>
                <div className='flex flex-col justify-center items-center'>
                    <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center pb-3  text-nowrap '>
                        {title}
                        <span className='text-gradient'> {highlightedText}</span>
                    </h2>
                    <p className='md:text-sm text-xs font-light text-justify'>{description}</p>
                </div>
                <Image src={imageSrc} alt={imageAlt} width={600} height={180} className='w-full xl:w-[600px]  h-[180px]' />
            </div>
        </div>
    )
}

export default Description

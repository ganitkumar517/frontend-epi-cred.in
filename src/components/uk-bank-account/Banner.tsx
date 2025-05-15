import React from 'react'
import Image from 'next/image'
import Grid from '@/components/common/Grid';

interface BannerProps {
    title: string;
    subtitle: string;
    bankLogo: string;
    bankLogoAlt?: string;
    features: Array<{
        icon: string;
        title: string;
        value: string;
    }>;
    button1Text: string;
    button2Text: string;
    onButton1Click?: () => void;
    onButton2Click?: () => void;
    absoluteImageSrc?: string;
    absoluteImageAlt?: string;
}

const Banner : React.FC<BannerProps> = ({
    title,
    subtitle,
    bankLogo,
    bankLogoAlt = 'bank-logo',
    features,
    button1Text,
    button2Text,
    onButton1Click,
    onButton2Click,
    absoluteImageSrc = '/refer-earn/city.png',
    absoluteImageAlt = 'background'
}) => {

    return (
        <div className="xl:h-[420px] md:h-[300px] relative ">
            {/* Grid Overlay */}
            <div className="w-full h-full absolute left-0 right-0 top-0 z-10 ">
                <Grid />
            </div>
            
            {absoluteImageSrc && (
                <Image
                    src={absoluteImageSrc}
                    alt={absoluteImageAlt}
                    width={650}
                    height={350}
                    className="absolute top-14 left-20 -z-10 xl:w-[650px] xl:h-[350px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px]"
                />
            )}
                
            <div className='flex flex-col md:flex-row xl:gap-20 lg:gap-14 gap-6 items-center'>
                <div className='xl:w-[650px]  flex justify-center items-center md:p-14 h-full xl:h-[370px]'>
                    <div className='bg-white rounded-2xl'>
                        <Image 
                            src={bankLogo}
                            alt={bankLogoAlt} 
                            width={320} 
                            height={160} className='md:h-[160px]' 
                        />
                    </div>
                </div>
                <div className='w-full flex flex-col gap-2 px-5 mt-5 '>
                    <p className='xl:text-5xl md:text-3xl mxs:text-2xl text-xl text-[#C71010] font-bold text-nowrap'>{title}</p>
                    <p className='xl:text-2xl md:text-xl mxs:text-base  text-sm '>{subtitle}</p>


                    <div className='flex flex-wrap gap-6 xl:justify-between lg:pt-8 py-5'>
                        {features.map((feature, index) => (
                            <div key={index} className='flex gap-2 items-center text-nowrap'>
                                <Image src={feature.icon} alt='' width={36} height={36} />
                                <div>
                                    <p className='font-bold lg:text-base text-xs'>{feature.title}</p>
                                    <p className='lg:text-xs text-[10px]'>{feature.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* <div className='flex flex-wrap gap-6 xl:justify-between lg:pt-8 py-5'>
                        <div className='flex gap-2 items-center text-nowrap'>
                            <Image src="" alt='' width={36} height={36} />
                            <div>
                                <p className='font-bold lg:text-base text-xs'></p>
                                <p className=' lg:text-xs text-[10px] '></p>
                            </div>
                        </div>
                        <div className='flex gap-2 items-center text-nowrap'>
                            <Image src="" alt='' width={36} height={36} />
                            <div>
                                <p className='font-bold lg:text-base text-xs '></p>
                                <p className='  lg:text-xs text-[10px] '></p>
                            </div>
                        </div>
                        <div className='flex gap-2 items-center text-nowrap'>
                            <Image src="" alt='' width={36} height={36} />
                            <div>
                                <p className='font-bold lg:text-base text-xs '></p>
                                <p className='  lg:text-xs text-[10px]'></p>
                            </div>
                        </div>
                    </div> */}


                    <div className='flex md:gap-10 gap-2 lg:mt-12 z-30 justify-between md:justify-normal'>
                        <button
                            className="shin bg-white border-gradient p-2 xs:text-base text-sm w-[150px]  sm:w-[180px] rounded-lg font-bold hover:scale-105 transition-custom"
                        >
                            <div className="text-gradient">{button1Text}</div>
                        </button>

                        <button
                            className="shin bg-custom-effect p-2 xs:text-base text-sm w-[150px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
                        >
                            {button2Text}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        // ClaimFormDialog

    )

}


export default Banner

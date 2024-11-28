import Image from 'next/image';
import React from 'react';
import Image1 from '../../../public/image/picture-profile-demo.svg';
const Image2 = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174571/image/wknftbrahcedt3vqvrwj.svg";

const Speakers = () => {
    return (
        <div className='flex flex-col mt-16'>
            <h1 className='flex justify-center md:justify-start px-4 md:px-20 text-gradient font-bold text-4xl md:text-5xl'>
                Speakers
            </h1>
            <div className='flex flex-col md:flex-row mt-12'>
                {/* Speaker 1 */}
                <div className='w-full md:w-1/2 px-4 md:px-10 pt-10'>
                    <div className='relative mb-16 md:mb-32 max-w-sm mx-auto'>
                        <div className='rounded overflow-hidden shadow-md bg-[#02347D] pb-24'>
                            <div className='absolute -mt-16 w-full flex justify-center'>
                                <div className='h-28 w-28 md:h-32 md:w-32'>
                                    <Image
                                        src={Image1}
                                        alt='speaker-image'
                                        className='rounded-full bg-white object-cover h-full w-full shadow-md'
                                    />
                                </div>
                            </div>
                            <div className='px-6 mt-20 pt-2'>
                                <h1 className='font-bold text-2xl md:text-3xl text-white text-center mb-1'>
                                    Prabhnoor Singh
                                </h1>
                                <p className='text-white text-base md:text-lg text-center'>
                                    Founder & CEO, EpiCred
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='w-full md:w-1/2 px-4 md:px-10 pt-10'>
                    <div className='relative mb-16 md:mb-32 max-w-sm mx-auto'>
                        <div className='rounded overflow-hidden shadow-md bg-[#02347D] pb-24'>
                            <div className='absolute -mt-16 w-full flex justify-center'>
                                <div className='h-28 w-28 md:h-32 md:w-32'>
                                    <Image
                                        src={Image2}
                                        width={112}
                                        height={112}
                                        alt='speaker-image'
                                        className='rounded-full bg-white object-cover h-full w-full shadow-md'
                                    />
                                </div>
                            </div>
                            <div className='px-6 mt-20 pt-2'>
                                <h1 className='font-bold text-2xl md:text-3xl text-white text-center mb-1'>
                                    Simran Jakhar
                                </h1>
                                <p className='text-white text-base md:text-lg text-center'>
                                    Co-Founder & COO, EpiCred
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Speakers;

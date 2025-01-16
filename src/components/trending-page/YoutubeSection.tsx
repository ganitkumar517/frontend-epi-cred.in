import React from 'react'

export default function YoutubeSection() {
    return (
        <div className='md:py-16 py-12 px-4 lg:px-20 flex flex-col gap-6 md:flex-row justify-between items-center bg-[#EBEDF0]'>
            <div className='text-center md:text-start'>
                <h1 className='lg:text-6xl md:text-4xl text-2xl leading-[120%] '>Bank compete,</h1>
                <h1 className='lg:text-6xl md:text-4xl text-2xl leading-[120%] '> We negotiate, </h1>
                <h2 className='text-gradient lg:text-6xl md:text-4xl text-2xl font-bold '>You save !</h2>
            </div>
            <div className="relative lg:w-[600px] lg:h-[360px] md:w-[400px] md:h-[220px] w-[300px] h-[170px]">
                <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/j6r2i_mIaLA"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="rounded-lg"
                ></iframe>
            </div>
        </div>
    )
}

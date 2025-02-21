import React, { useState } from 'react';
import Image from 'next/image';

export default function YoutubeSection() {
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);

    const loadVideo = () => setIsVideoLoaded(true);

    return (
        <div className="py-10 px-4 lg:px-16 flex flex-col gap-6 md:flex-row justify-between items-center bg-[#EBEDF0]">
            <div className="text-center md:text-start">
                <h1 className="lg:text-6xl md:text-4xl text-2xl leading-[120%]">Bank compete,</h1>
                <h1 className="lg:text-6xl md:text-4xl text-2xl leading-[120%]"> We negotiate, </h1>
                <h2 className="text-gradient lg:text-6xl md:text-4xl text-2xl font-bold">You save !</h2>
            </div>

            <div
                className="relative lg:w-[600px] lg:h-[360px] md:w-[400px] md:h-[220px] w-[300px] h-[170px] rounded-lg overflow-hidden cursor-pointer"
                onClick={loadVideo}
            >
                {isVideoLoaded ? (
                    <iframe
                        width="100%"
                        height="100%"
                        src="https://www.youtube.com/embed/HjttdOAXQDs?autoplay=1"
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="rounded-lg"
                    ></iframe>
                ) : (
                    <div className="w-full h-full bg-black flex justify-center items-center relative">
                        <Image
                            src={`https://img.youtube.com/vi/HjttdOAXQDs/hqdefault.jpg`}
                            alt="YouTube Video Thumbnail"
                            fill
                            loading="lazy"
                            sizes="(max-width: 768px) 100vw, 600px"
                            className="object-cover"
                        />
                        <div className="absolute inset-0 flex justify-center items-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="64"
                                height="64"
                                fill="white"
                                viewBox="0 0 16 16"
                                className="opacity-80 hover:opacity-100 transition"
                            >
                                <path d="M10.804 8 5.278 11.528V4.472L10.804 8z" />
                                <path
                                    fillRule="evenodd"
                                    d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16ZM8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Z"
                                />
                            </svg>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

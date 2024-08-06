'use client'
import React from 'react';
import ErrorScreen from '../../public/image/error-not-found.svg';
import Image from 'next/image';
import Nav from '../components/common/Nav';
import { useRouter } from 'next/navigation';

const NotFound = () => {
    const router = useRouter();

    const handleGoBack = () => {
        router.back();
    };

    return (
        <Nav>
            <div
                className="flex flex-col fixed top-10 left-0 right-0 bottom-0"
                style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
            >
                <div className="flex flex-col justify-center items-center h-full">
                    <Image src={ErrorScreen} alt="Error Screen" height={250} width={320} className="scale-75" />
                    <p className="font-semibold text-2xl py-2">Something went wrong.</p>
                    <p className="text-[#6B6B6B] py-2 text-[14px]">Sorry, we cannot find the page that you are looking for.</p>
                    <button
                        onClick={handleGoBack}
                        className="shin bg-custom-effect p-2 w-[180px] rounded-10 mt-6 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
                    >
                        Go Back
                    </button>
                </div>
                <div className="flex justify-end px-2 mt-6 text-gray-400">
                    <p>
                        Powered by <span className="text-blue-400 px-2">Edutech EpiScholar</span>
                    </p>
                </div>
            </div>
        </Nav>
    );
};

export default NotFound;

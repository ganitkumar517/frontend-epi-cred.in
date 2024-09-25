'use client'
import React, { useEffect, useState } from 'react'
import BoyIcon from '../../../public/dashboard/boy-vector.svg'
import GlobeWithPlan from '../../../public/dashboard/globeWithPlan.svg'
import SubmitNowIcon from '../../../public/dashboard/submit-now-icon.svg'
import Image from 'next/image'
import ProgressWizard from './ProgressWizard'
import ProgressGauge from './ProgressGauge'
import { getAccessToken, getProfilePic } from '@/utils'
import { jwtDecode } from 'jwt-decode'
import { useRouter } from 'next/navigation'
import ContactFormDialog from '../common/ContactFormDialog'
import ServicesCard from './ServicesCard'


interface JwtPayload {
    sub: string;
    name: string;
    email: string;
}

export default function Dashboard() {
    const [profile, setProfile] = useState<JwtPayload | null>(null);
    const router = useRouter();
    const currentDate = new Date();

    const formattedDate = currentDate.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    useEffect(() => {
        const storedProfile = getAccessToken();
        if (storedProfile) {
            try {
                const decoded: JwtPayload = jwtDecode(storedProfile);
                setProfile(decoded);
            } catch (error) {
                router.push('/')
                console.error('Error decoding JWT:', error);
            }
        }
    }, []);

    const formatName = (name: string | undefined) => {
        if (!name) return '';
        const [firstName] = name.split(' ');
        return firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    };
    return (
        <div>
            <div className='mt-12 pr-8 pb-12 hidden lg:block'>
                <div className='h-64 flex px-14 justify-between rounded-[32px] pt-7 ' style={{ border: "1px solid #DA00FF", backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
                    <div className='text-[#02347D] flex flex-col justify-evenly'>
                        <p>{formattedDate}</p>
                        <div>
                            <p className='font-semibold text-4xl'>Welcome back, {formatName(profile?.name)} !</p>
                            <p>Always stay updated in your student portal</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className='self-end'>
                            <Image src={BoyIcon} alt='boy-icon' />
                        </div>
                        <div className='self-start'>
                            <Image src={GlobeWithPlan} alt='globe-icon' />
                        </div>
                        <div className='self-center'>
                            <Image src={SubmitNowIcon} alt='submit-nows-icon' />
                        </div>
                    </div>
                </div>
                <div className='my-12'>
                    <ProgressWizard />
                </div>
                <div className='flex items-center lg:flex-col xl:flex-row lg:justify-center xl:justify-between  xl:pr-16'>
                    <ServicesCard />
                    <div className='flex flex-col gap-9 items-center'>
                        <ProgressGauge value={100} />
                        <button className='font-bold py-2  bg-custom-effect text-white w-56 text-xl rounded-full' onClick={() => router.push('/dashboard/documents')}>Upload Documents</button>
                    </div>
                </div>
            </div>
            <div className='lg:hidden mt-12 pb-12'>
                <div className='h-52 flex px-7 mx-4 justify-between rounded-[32px]' style={{ border: "1px solid #DA00FF", backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
                    <div className='text-[#02347D] flex flex-col justify-evenly'>
                        <p className='text-xs'>{formattedDate}</p>
                        <div>
                            <p className='font-semibold text-2xl mb-2'>Welcome back, {formatName(profile?.name)} !</p>
                            <p className='text-xs'>Always stay updated in your student portal</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className='self-end'>
                            <Image src={BoyIcon} alt='boy-icon' className='' />
                        </div>
                    </div>
                </div>
                <div className='mt-12'>
                    <ProgressWizard />
                </div>
                <div>
                    <ServicesCard />
                </div>
                <div className='flex flex-col gap-9 items-center'>
                    <ProgressGauge value={100} />
                    <button className='font-bold py-2  bg-custom-effect text-white w-56 text-xl rounded-full' onClick={() => router.push('/dashboard/documents')}>Upload Documents</button>
                </div>
            </div>
        </div>
    )
}

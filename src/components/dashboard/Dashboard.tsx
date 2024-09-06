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
    const steps = [
        {
            label: 'Education Loan',
            description: 'Get loan on the best interest rates for your study abroad dream.',
            textColor: "text-[#3AB2BB]",
            cardStyle: "linear-gradient(89.86deg, #C6ECEF 0.11%, #DCFBFF 98.79%)",
            buttonStyle: "0px 4px 24px 0px #20ADB8",
            buttonColor: "bg-[#3AB2BB]",
        },
        {
            label: 'Accommodation',
            description: 'Choose from best facility available in your own budget.',
            textColor: "text-[#8376D5]",
            cardStyle: "linear-gradient(89.86deg, #BED0FF 0.11%, #C0C2FF 98.79%)",
            buttonStyle: "0px 4px 24px 0px #6252CB",
            buttonColor: "bg-[#8376D5]",
        },
        {
            label: 'Credit Card',
            description: 'Get loan on the best interest rates for your study abroad dream.',
            textColor: "text-[#D7A208]",
            cardStyle: "linear-gradient(89.86deg, #FEF3E8 0.11%, #FEE5C9 98.79%)",
            buttonStyle: "0px 4px 24px 0px #D7A208",
            buttonColor: "bg-[#D7A208]",
        },
        {
            label: 'Sim Card',
            description: 'Get the sim cards which works internationally for you.',
            textColor: "text-[#C63673]",
            cardStyle: "linear-gradient(89.86deg, #FBDAE8 0.11%, #F4C2D7 98.79%)",
            buttonStyle: "0px 4px 24px 0px #C63673",
            buttonColor: "bg-[#C63673]",
        },
    ];
    const formatName = (name: string | undefined) => {
        if (!name) return '';
        const [firstName] = name.split(' ');
        return firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    };
    return (
        <div className='mt-12 pr-8 pb-12'>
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
            <div className='flex items-center justify-between pr-16'>
                <div className='grid grid-cols-2 gap-y-12 w-[750px]'>
                    {steps.map((ele) => (
                        <div className='w-80 h-32 rounded-2xl flex items-center pr-6 pl-4 gap-2' style={{ boxShadow: "0px 8px 48px 0px #00000029", background: ele.cardStyle }}>
                            <div>
                                <p className={`text-xl mb-2 font-bold ${ele.textColor}`}>{ele.label}</p>
                                <p className='text-secondary-75 text-xs'>{ele.description}</p>
                            </div>
                            <div>
                                <ContactFormDialog>
                                    <button className={`py-4 ${ele.buttonColor} text-white w-28 rounded-xl font-bold`} style={{ boxShadow: ele.buttonStyle }}>Apply Now</button>
                                </ContactFormDialog>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='flex flex-col gap-9 items-center'>
                    <ProgressGauge value={100} />
                    <button className='font-bold py-2  bg-custom-effect text-white w-56 text-xl rounded-full' onClick={() => router.push('/dashboard/documents')}>Upload Documents</button>
                </div>
            </div>
        </div>
    )
}

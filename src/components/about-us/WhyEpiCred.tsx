import React from 'react';
import Heading from './Heading';
import Image from 'next/image';

export default function WhyEpiCred() {
    const data = [
        {
            id: 1,
            heading: 'Hassle Free Loans',
            image: '/about/why-epicred/hassle-free-loans.svg',
            className: 'bg-primary-50 border hover:border-[#FC8A73]',
        },
        {
            id: 2,
            heading: 'Wide Lender Network',
            image: '/about/why-epicred/wide-lender-network.svg',
            className: 'bg-success-50 border hover:border-[#32CF19]',
        },
        {
            id: 3,
            heading: 'Personalized Expert Assistance',
            image: '/about/why-epicred/personalized-expert-assistance.svg',
            className: 'bg-warning-50 border hover:border-[#F0B827]',
        },
        {
            id: 4,
            heading: 'No Hidden Charges',
            image: '/about/why-epicred/no-hidden-charges.svg',
            className: 'bg-[#C0CAFF8C] border hover:border-[#3727F0]',
        },
        {
            id: 5,
            heading: 'Lowest Interest Rates',
            image: '/about/why-epicred/lowest-interest-rates.svg',
            className: 'bg-[#DDE2FF] border hover:border-[#3727F0]',
        },
        {
            id: 6,
            heading: 'Loans Without Collateral',
            image: '/about/why-epicred/loans-without-collateral.svg',
            className: 'bg-warning-50 border hover:border-[#F0B827]',
        },
        {
            id: 7,
            heading: 'Disbursement Guarantee',
            image: '/about/why-epicred/disbursement-guarantee.svg',
            className: 'bg-success-50 border hover:border-[#32CF19]',
        },
        {
            id: 8,
            heading: 'Documents Pickup',
            image: '/about/why-epicred/documents-pickup.svg',
            className: 'bg-primary-50  border hover:border-[#FC8A73]',
        },
    ];

    return (
        <section className='flex flex-col items-center py-28 px-4 md:px-8'>
            <div className='mb-16 md:mb-24'>
                <Heading startText={'Why'} endText={'EpiCred?'} HighLighterComponent={''} />
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12 lg:gap-16 w-full max-w-[1200px]'>
                {data.map((item) => (
                    <div
                        key={item.id}
                        className={`h-[250px] sm:h-[280px] md:h-[300px] w-full sm:w-[180px] md:w-[220px] lg:w-[190px] xl:w-[250px] border rounded-3xl flex flex-col justify-evenly items-center hover:shadow-[0px_16px_32px_0px_rgba(0,0,0,0.12)] transition-all duration-300 ${item.className}`}
                    >
                        <Image src={item.image} alt={'icons'} width={100} height={100} />
                        <h2 className='font-bold text-lg sm:text-xl text-center w-full px-4'>{item.heading}</h2>
                    </div>
                ))}
            </div>
        </section>
    );
}

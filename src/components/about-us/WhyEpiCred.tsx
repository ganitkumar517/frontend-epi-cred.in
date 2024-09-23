import React from 'react';
import Heading from './Heading';
import Highlighter from '../../../public/about/vector/why-epicred-highlighter.svg';
import Image from 'next/image';


export default function WhyEpiCred() {
    const data = [
        {
            id: 1,
            heading: "Hassle Free Loans",
            image: "/about/why-epicred/hassle-free-loans.svg",
            className: "bg-primary-50 border hover:border-[#FC8A73]"
        },
        {
            id: 2,
            heading: "Wide Lender Network",
            image: "/about/why-epicred/wide-lender-network.svg",
            className: "bg-success-50 border hover:border-[#32CF19]"
        },
        {
            id: 3,
            heading: "Personalized Expert Assistance",
            image: "/about/why-epicred/personalized-expert-assistance.svg",
            className: "bg-warning-50 border hover:border-[#F0B827]"
        },
        {
            id: 4,
            heading: "No Hidden Charges",
            image: "/about/why-epicred/no-hidden-charges.svg",
            className: "bg-[#C0CAFF8C] border hover:border-[#3727F0]"
        },
        {
            id: 5,
            heading: "Lowest Interest Rates",
            image: "/about/why-epicred/lowest-interest-rates.svg",
            className: "bg-[#DDE2FF] border hover:border-[#3727F0]"
        },
        {
            id: 6,
            heading: "Loans Without Collateral",
            image: "/about/why-epicred/loans-without-collateral.svg",
            className: "bg-warning-50 border hover:border-[#F0B827]"
        },
        {
            id: 7,
            heading: "Disbursement Guarantee",
            image: "/about/why-epicred/disbursement-guarantee.svg",
            className: "bg-success-50 border hover:border-[#32CF19]"
        },
        {
            id: 8,
            heading: "Documents Pickup",
            image: "/about/why-epicred/documents-pickup.svg",
            className: "bg-primary-50  border hover:border-[#FC8A73]"
        }
    ];
    return (
        <section className='flex flex-col items-center py-28 '>
            <div className='mb-24'>
                <Heading startText={"Why"} endText={"EpiCred?"} HighLighterComponent={""} />
            </div>
            <div className='grid grid-cols-4 gap-20 w-[1096px] '>
                {data.map((item) => (
                    <div className={`h-[300px] w-[250px] border rounded-3xl flex flex-col justify-evenly items-center   hover:shadow-[0px_16px_32px_0px_rgba(0,0,0,0.12)]  transition-all duration-300 ${item.className}`}>
                        <Image src={item.image} alt={"icons"} width={120} height={120} />
                        <h2 className='font-bold text-xl text-center w-52'>{item.heading}</h2>
                    </div>
                ))}
            </div>
        </section>
    );
}

import React from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Image from 'next/image';

// Sample bank data
const bankData = [
    {
        name: 'Bank 1',
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/tjismsq2vlzgshhstzbx.svg',
        loanAmount: '100% Coverage',
        interestRate: '10.25% - 12%',
    },
    {
        name: 'Bank 2',
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/osjihiwool7ldji7q4oz.svg',
        loanAmount: '100% Coverage',
        interestRate: '10% - 13%',
    },
    {
        name: 'Bank 3',
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/hczrrfxcgmcslmuxgwt4.svg',
        loanAmount: '100% Coverage',
        interestRate: '10% - 13%',
    },
];

export default function Lenders() {
    return (
        <div className="bg-[#EBEDF0] py-16 px-20 flex flex-col gap-16">
            <div className="text-[40px] leading-[120%] font-bold text-center">
                15+ Trusted <span className="text-gradient">Lenders</span>
            </div>
            <div className="text-[32px] leading-[120%] text-secondary-100 font-bold text-center">
                5-Min Loan Eligibility Check - <span className="text-gradient">No Document Sharing Required!</span>
            </div>
            <div className="flex justify-between">
                <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-bold text-[#262626]">Find out your eligibility based on:</h3>
                    <div className="flex items-center gap-1">
                        <p>
                            <CheckCircleIcon className="text-success-300" /> Academic profile and future goals
                        </p>
                    </div>
                    <div className="flex items-center gap-1">
                        <p>
                            <CheckCircleIcon className="text-success-300" /> Financial background & requirements
                        </p>
                    </div>
                    <div className="flex items-center gap-1">
                        <p>
                            <CheckCircleIcon className="text-success-300" /> Confirmation of co-applicant & collateral
                        </p>
                    </div>
                    <button
                        className="rounded-full px-8 max-w-64 font-bold text-white py-3 mt-8"
                        style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}
                    >
                        Check loan eligibility
                    </button>
                </div>
                <div>
                    <div className="overflow-x-auto">
                        <table className="w-full border-spacing-y-2 border-separate text-left ">
                            <thead className='rounded-lg'>
                                <tr className="bg-gradient-to-b rounded-3xl from-[#390342] to-[#021339] text-white">
                                    <th className="px-6 py-4 font-bold rounded-l-lg">Bank Name</th>
                                    <th className="px-6 py-4 font-bold">Loan Amount</th>
                                    <th className="px-6 py-4 font-bold rounded-r-lg">Interest Rate</th>
                                </tr>
                            </thead>
                            <tbody className="gap-y-2">
                                {bankData.map((bank, index) => (
                                    <tr
                                        key={index}
                                        className="border-b hover:bg-gray-50 bg-white rounded-2xl"
                                        style={{ rowGap: '8px' }}
                                    >
                                        <td className="px-6 py-4 rounded-l-lg">
                                            <div className="flex items-center gap-2">
                                                <Image src={bank.image} alt={bank.name} width={120} height={36} />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 ">{bank.loanAmount}</td>
                                        <td className="px-6 py-4 rounded-r-lg">{bank.interestRate}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <p className="text-secondary-75 text-sm text-center">
                **Strict data privacy policy: Your personal information remains confidential. Share your documents only
                with the lenders of your choice.
            </p>
        </div>
    );
}

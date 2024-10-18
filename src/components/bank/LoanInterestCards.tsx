import React from 'react'
import PercentIcon from '@mui/icons-material/Percent';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import { Icon } from '@mui/material';

export default function LoanInterestCards() {
    const cardData = [
        {
            title: "Margin",
            description: "15%",
            subHeading: '',
            Icon: PercentIcon,
        },
        {
            title: "Loan Tenure",
            description: "Upto 15 years",
            subHeading: '',
            Icon: AccessTimeIcon,
        },
        {
            title: "Secured Loan",
            description: "Up To 75 Lac",
            subHeading: 'Amount',
            Icon: LockOutlinedIcon,

        },
        {
            title: "Unsecured Loan",
            description: "Up To 40 Lac",
            subHeading: 'Amount',
            Icon: LockOpenIcon,
        },
    ];

    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 md:grid-cols-3 gap-4 md:gap-6 justify-items-center lg:w-[900px] w-full md:mx-auto py-10">
            {cardData.map((card, index) => (
                <div
                    key={index}
                    className="w-48 h-48 text-[#02347D] gap-4 justify-center items-center bg-white border border-gradient !rounded-lg shadow-md p-4 flex flex-col text-center hover:shadow-[0px_12px_32px_0px_rgba(68,121,206,0.32)] transition-shadow duration-300"
                // style={{ boxShadow: '0px 12px 32px 0px #4479CE52' }}
                >
                    <div className='flex items-end gap-2'>
                        <h3 className=" font-semibold">{card.title}</h3>
                        <card.Icon fontSize='small' />
                    </div>
                    <h3 className="text-sm">{card.subHeading}</h3>
                    <p className="text-xl font-bold">{card.description}</p>
                </div>
            ))}
        </div>
    );
};

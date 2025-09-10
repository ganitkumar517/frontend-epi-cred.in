import Image from 'next/image';
import React from 'react'

export default function DreamDestinationNew() {

    const countries = [
        {
            "name": "Australia",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757055671/australia_rrniqu.webp",
            "link": '/abroad-education-loan/student-loan-australia',
        },
        {
            "name": "Canada",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757055706/canada_lzucab.webp",
            "link": '/abroad-education-loan/student-loan-canada',
        },
        {
            "name": "France",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757055682/france_ttzalc.webp",
            "link": '/abroad-education-loan/student-loan-france',
        },
        {
            "name": "Germany",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757055656/germany_o8q1ws.webp",
            "link": '/abroad-education-loan/student-loan-germany',

        },
        {
            "name": "Ireland",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757055695/ireland_ao36jq.webp",
            "link": '/abroad-education-loan/education-loan-for-ireland',

        },
        {
            "name": "New Zealand",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757055720/new_zealand_yri5nj.webp",
            "link": '/abroad-education-loan/education-loan-new-zealand'

        },
        {
            "name": "United kingdom",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757055639/united_kingdom_rh0hds.webp",
            "link": '/abroad-education-loan/student-loan-uk',

        },
        {
            "name": "United States",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757055626/united_states_fztxjz.webp",
            "link": '/abroad-education-loan/us-student-loans',
        }
    ]

    return (
        <div className="py-20 flex flex-col justify-center items-center">
            <div className="md:mb-12 mb-10 text-center flex justify-center flex-col items-center">
                <h2 className="text-[#3A3A3A] font-bold lg:text-3xl md:text-2xl text-base relative">
                    Loan for your
                    <h2 className="text-gradient ml-2 inline">Dream Destination</h2>
                </h2>
                <p className="lg:text-xl mt-6 text-base">
                    You can choose from top countries for your dream
                </p>
            </div>
            <div className="flex flex-wrap xl:justify-between justify-center gap-3 px-4 md:px-10 lg:px-20 w-full">
                {countries.map((country, index) => (
                    <a href={country.link}>
                        <div
                            key={index}
                            className="flex gap-3 items-center rounded-full border border-[#E8E8E8] px-3 pr-4 py-2.5"
                            style={{ width: 'fit-content', minWidth: '0' }}
                        >
                            <div>
                                <Image src={country.image} alt={country.name + "-icon"} width={24} height={24} className='w-4 h-4 md:w-6 md:h-6' />
                            </div>
                            <p className="text-blue-500 md:text-sm text-xs whitespace-nowrap">{country.name}</p>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    )
}

import React, { useState } from 'react'

const cities = [
    { title: "Chandigarh", link: "/education-loan/chandigarh-education-loan" },
    { title: "Delhi", link: "/education-loan/delhi-education-loan" },
    { title: "Ahmedabad", link: "/education-loan/ahmedabad-education-loan" },
    { title: "Bengaluru", link: "/education-loan/bengaluru-education-loan" },
    { title: "Chennai", link: "/education-loan/chennai-education-loan" },
    { title: "Faridabad", link: "/education-loan/faridabad-education-loan" },
    { title: "Gurugram", link: "/education-loan/gurugram-education-loan" },
    { title: "Hyderabad", link: "/education-loan/hyderabad-education-loan" },
    { title: "Kolkata", link: "/education-loan/kolkata-education-loan" },
    { title: "Lucknow", link: "/education-loan/lucknow-education-loan" },
    { title: "Mumbai", link: "/education-loan/mumbai-education-loan" },
    { title: "Nagpur", link: "/education-loan/nagpur-education-loan" },
    { title: "Patna", link: "/education-loan/patna-education-loan" },
    { title: "Pune", link: "/education-loan/pune-education-loan" },
    { title: "Surat", link: "/education-loan/surat-education-loan" },
];

export default function Cities() {
    const [showAll, setShowAll] = useState(false);

    const visibleCities = showAll ? cities : cities.slice(0, 10);

    return (
        <div className='mt-16 flex flex-col justify-center items-center gap-12 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] font-bold text-center'>
                Find Best Loan Options for <span className='text-gradient'> Top Indian Cities</span>
            </h2>
            <div className="overflow-auto w-full px-4 lg:px-20 flex flex-wrap gap-3 justify-evenly lg:justify-center">
                {visibleCities.map((city) => (
                    <a
                        key={city.title}
                        href={city.link}
                        className="px-4 py-2 rounded-full text-[#4479CE] font-medium text-sm transition-colors border border-[#EE8AFF] hover:underline"
                    >
                        {city.title}
                    </a>
                ))}
            </div>
            {cities.length > 10 && (
                <button
                    onClick={() => setShowAll((prev) => !prev)}
                    className="  text-[#DA00FF] font-medium text-sm underline"
                >
                    {showAll ? "View Less Cities" : "View More Cities"}
                </button>
            )}
        </div>
    );
}

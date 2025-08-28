import Image from 'next/image';
import React from 'react';

const bankData = {
    privateBanks: [
        { name: "ICICI Bank", image: "/banks/icici.png", interestRateAbroad: "9.50% per annum - 14.25% per annum", interestRateIndia: "Varies" },
        { name: "HDFC Bank", image: "/banks/hdfc.png", interestRateAbroad: "Varies", interestRateIndia: "Starting from 10.50% p.a." },
        { name: "IDFC First Bank", image: "/banks/idfc.png", interestRateAbroad: "9.5% - 15%", interestRateIndia: "9.5%" },
        { name: "Axis Bank", image: "/banks/axis.png", interestRateAbroad: "MCLR: 9.38%, Above 4 Lakhs: 11.08%", interestRateIndia: "Up to 4 Lakhs: 12.75%, Above 4 Lakhs: 9.58%" }
    ],
    publicBanks: [
        {
            name: "SBI",
            image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281480/sbi_qyebq1.png",
            summary: "SBI Student Loan Scheme (For domestic and abroad): Without Collateral (Upto ₹7.50 lakh): 9.00%, With Collateral (Above ₹7.50 lakh): 9.00%, Takeover above ₹10.00 lakh (with collateral): 9.90%",
            details: [
                {
                    title: "SBI Student Loan Scheme (For domestic and abroad)",
                    items: [
                        "Interest Rate:",
                        "Without Collateral (Upto ₹7.50 lakh): 10.90%",
                        "With Collateral (Above ₹7.50 lakh): 9.90%",
                        "Takeover above ₹10.00 lakh (with collateral): 9.90%"
                    ]
                },
                {
                    title: "SBI Scholar Loan Scheme (For domestic only)",
                    items: [
                        "Interest Rate:",
                        "For select institutions: 7.90% to 9.40%",
                        "Takeover (above Rs. 10.00 Lacs): 7.90% to 9.40%"
                    ]
                },
                {
                    title: "SBI Global Ed-Vantage (For Abroad Only)",
                    items: [
                        "Interest Rate:",
                        "With Collateral (Above ₹7.50 lakh to ₹3.00 crore): 9.90%",
                        "Takeover above ₹10.00 lakh (with collateral): 9.90%"
                    ]
                }
            ]
        },
        {
            name: "Bank of Baroda",
            image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281478/baroda_heewej.png",
            summary: "Baroda Digital Education Loan (For Indian Students in full time online courses within India): AA: 7.90%, A: 8.20%",
            details: [
                {
                    title: "Baroda Digital Education Loan (For Indian Students who have secured admission in full time online course of the premier institute (within India))",
                    items: [
                        "Interest Rates:",
                        "AA: 7.90%",
                        "A: 8.20%",
                        "Top 5 IIMs viz., IIM-Ahmedabad, IIM-Bangalore, IIM-Calcutta, IIM-Mumbai & IIM-Kozhikode: 7.85%",
                        "B: 9.50%",
                        "C: 9.70%"
                    ]
                },
                {
                    title: "Baroda Gyan (For Domestic Only)",
                    items: [
                        "Interest Rates:",
                        "Upto Rs.7.50 Lakh: 10.90%",
                        "Above Rs 7.50 Lakh: 10.80%",
                        "(Special rate of Interest for Children of defense personal under Baroda Yodha education Loan Scheme): 10.00%"
                    ]
                },
                {
                    title: "Baroda Scholar (For Abroad Only)",
                    items: [
                        "Interest Rates (For Premier Institutions):",
                        "Abroad: 9.45%",
                        "Abroad (for CANADA): 9.45%"
                    ]
                },
                {
                    title: "For non-Premier Institution",
                    items: [
                        "Upto Rs.7.50 Lakh: 10.90%",
                        "Above Rs 7.50 Lakh: 9.95%",
                        "Special rate of Interest for Children of defense personal Under Baroda Yodha education Loan Scheme: 9.95%",
                        "Above Rs 7.50 lakh: 11.45%"
                    ]
                }
            ]
        },
        {
            name: "Punjab National Bank",
            image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281479/punjab_vfozdh.png",
            summary: "Special Union Education Loan Schemes for Premier Abroad Studies: Interest rates vary depending on the loan amount",
            details: [
                {
                    title: "Special Union Education Loan Schemes for Premier Institute Abroad Studies",
                    items: [
                        "Interest rates will vary depending on the loan amount"
                    ]
                },
                {
                    title: "Special Union Education Loan Scheme for Premier Medical Institutes - Union Medicos",
                    items: [
                        "Interest Rates vary on the loan amount"
                    ]
                },
                {
                    title: "Special Scheme for students of Premier Management & Technical Institutes Inland-TIER I",
                    items: [
                        "Interest Rates:",
                        "EBLR-0.70% (floating) for Category 'A' Institutes",
                        "EBLR (floating) for category 'B' Institutes"
                    ]
                },
                {
                    title: "Union Education India / Abroad/ NRI Student",
                    items: [
                        "Interest Rate: Starting from 10.35%"
                    ]
                }
            ]
        },
        {
            name: "Union Bank of India",
            image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281483/union_iiupyk.png",
            summary: "PNB Saraswati (Domestic only): 8.70% - 11.10%, PNB Udaan (For Abroad): 10.35% - 12.35%",
            details: [
                {
                    title: "PNB Saraswati (Domestic only)",
                    items: [
                        "Interest Rate: 8.70% - 11.10%"
                    ]
                },
                {
                    title: "PNB Udaan (For abroad)",
                    items: [
                        "Interest Rates: 10.35% - 12.35%"
                    ]
                }
            ]
        }
    ],
    nbfcs: [
        { name: "Avanse", image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281478/avanse_phtlgr.png", interestRateAbroad: "14.55% (Base Rate) + Spread", interestRateIndia: "Varies" },
        { name: "Auxilo", image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281478/auxilo_i7ef4f.png", interestRateAbroad: "15.10% (Base Rate) + Spread", interestRateIndia: "Varies" },
        { name: "Leap Finance", image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281479/leap_udrcqq.png", interestRateAbroad: "8.45% - 9.49%", interestRateIndia: "Varies" },
        { name: "Prodigy Finance", image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281479/prodify_ohdgbz.png", interestRateAbroad: "(7.3%, fixed interest rate - 0.66% variable), Fixed interest rate - 5%, administrative fee - 5%, Rate depends on the current SOFR (Secured Overnight Financing Rate)", interestRateIndia: "Varies" },
        { name: "Propelld", image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281482/propelled_rmvx14.png", interestRateAbroad: "11% - 15%", interestRateIndia: "Varies" }
    ]
};

const getCardBackground = (type: string, index: number) => {
    const colors = {
        private: ['bg-[#FFF0F1]', 'bg-[#FAEBFF]', 'bg-[#FFF4EB]', 'bg-[#FFF0F1]'],
        public: ['bg-[#FFF0F1]', 'bg-[#FAEBFF]', 'bg-[#FFF4EB]', 'bg-[#FFF0F1]'],
        nbfc: ['bg-[#FFF0F1]', 'bg-[#FAEBFF]', 'bg-[#FFF4EB]', 'bg-[#FFF0F1]', 'bg-[#FAEBFF]'],
    };
    return colors[type as keyof typeof colors][index % colors[type as keyof typeof colors].length];
};

const BankCard = ({ bank, type, index, showMore }: any) => {
    const isPublic = type === "public";
    return (
        <div className={`p-6 rounded-lg w-[230px] flex-shrink-0 ${getCardBackground(type, index)} hover:shadow-lg transition-shadow duration-300`}>
            <div className="flex gap-4 items-center">
                <Image
                    src={bank.image}
                    alt={`${bank.name} logo`}
                    height={25}
                    width={25}
                    className="object-contain"
                />
                <h3 className="text-sm font-semibold">{bank.name}</h3>
            </div>

            {/* Private and NBFC Banks */}
            {(type === "private" || type === "nbfc") && (
                <>
                    <ul className="list-disc list-inside space-y-4 mt-6 text-sm">
                        <li>
                            <span className="font-semibold">Interest Rate for Abroad:</span> {bank.interestRateAbroad}
                        </li>
                        <li>
                            <span className="font-semibold">Interest Rate for India:</span> {bank.interestRateIndia}
                        </li>
                    </ul>
                </>
            )}

            {/* Public Banks */}
            {isPublic && (
                <div className="mt-6 text-sm">
                    {!showMore ? (
                        <div className="mb-2">
                            <span className="font-semibold">{bank.summary}</span>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {bank.details.map((section: any, idx: number) => (
                                <div key={idx}>
                                    <div className="font-semibold mb-1">{section.title}</div>
                                    <ul className="list-disc list-inside ml-4">
                                        {section.items.map((item: string, i: number) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const EducationLoanRates = () => {
    const [showMore, setShowMore] = React.useState(false);
    return (
        <div className="flex flex-col gap-6 lg:px-20 md:px-10 px-4">
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Education Loan
                <span className='text-gradient'> Interest Rates by Banks in 2025 </span>
            </h2>
            <p className='text-justify md:text-sm text-xs font-light'>
                Below are some major features and benefits of margin money in education loans:
            </p>

            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                <span className='text-gradient'> Private Banks</span>
            </h2>
            <div className="flex flex-row xl:justify-center gap-6 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                {bankData.privateBanks.map((bank, index) => (
                    <BankCard key={index} bank={bank} type="private" index={index} />
                ))}
            </div>

            {/* Public Banks */}
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                <span className='text-gradient'> Public Banks</span>
            </h2>
            <div className="flex flex-row xl:justify-center  gap-6 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                {bankData.publicBanks.map((bank, index) => (
                    <BankCard key={index} bank={bank} type="public" index={index} showMore={showMore} />
                ))}
            </div>
            <div className="text-center mt-4">
                <button
                    className=" text-[#0066FF] border border-[#0066FF] px-4 py-2 rounded "
                    onClick={() => setShowMore((prev) => !prev)}
                >
                    {showMore ? "Show Less" : "Show More"}
                </button>
            </div>

            {/* NBFCs */}
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                <span className='text-gradient'> NBFCs Banks</span>
            </h2>
            <div className="flex flex-row gap-6 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                {bankData.nbfcs.map((bank, index) => (
                    <BankCard key={index} bank={bank} type="nbfc" index={index} />
                ))}
            </div>
        </div>
    );
};

export default EducationLoanRates;
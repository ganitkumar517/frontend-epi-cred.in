import React from 'react'


const CommonChallenges = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Common Challenges and
                <span className='text-gradient'> How We Help Overcome Them</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Education loans process can be overwhelming for many students; here are some common challenges students faced during the time of education loan </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 font-semibold'>
                    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
                        {[
                            "→ Complex eligibility criteria",
                            "→ Collateral issues and co-applicant's income",
                            "→ Complex and stressful features",
                            "→ No supportive environment and guidance.",
                            "→ Delays in loan disbursement and loan approval",
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                How EpiCred helps you
                <span className='text-gradient'> to overcome these challenges</span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 font-semibold '>
                    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
                        {[
                            "→ By providing collateral free loan options",
                            "→ Competitive interest rates",
                            "→ Support for low-income co-applications to find right lender",
                            "→ Throughout the process documentation support",
                            "→ Faster processing and disbursal ",
                            "→ Guidance and fund planning",
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CommonChallenges

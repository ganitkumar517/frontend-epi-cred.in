import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyStudy = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Why Study In
                <span className='text-gradient'> Canada?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Canada is a popular destination for international students, and even Indian students keep this country as one of their top choices. This is because Canada has high academic standards, and you get more research opportunities there. Even in 2025, 11 Canadian universities ranked among the top 200 universities globally in the QS World University Rankings.  </p>
            <p className='md:text-sm text-xs font-light '>The second most popular reason to study in Canada is that the Canadian economy is growing rapidly. Particularly, sectors like technology, healthcare, and engineering have seen phenomenal growth. As of August 2024, India continues to be the leading source of international students in Canada, with 427,000 Indian students enrolled in Canadian educational institutions.</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center '>
                <span className='text-gradient'> Education Loan to Study in Canada : Eligibility  </span>  for an Indian Student
            </h2>

            <p className='md:text-sm text-xs font-light '>In order to get an education loan in Canada as an Indian student, there are some requirements that need to be fulfilled. These are:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>Applicant must have Indian citizenship.You should be at least 18 years old </p>,
                        <p>
                            Offer letter from a recognized Canadian institution for a full-time program.
                        </p>,
                        <p>
                            Your age should be at least 18.
                        </p>,
                        <p>
                            Must have a good academic record.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default WhyStudy
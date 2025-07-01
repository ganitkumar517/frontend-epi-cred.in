import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyStudy = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Why Choose
                <span className='text-gradient'> UK for Higher Education?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Are you feeling confused about whether to move abroad to the UK? The United Kingdom offers international students a chance at world-class education. Student migration to the UK reached an all-time high in 2022, as more than 484,000 visas were issued. Do you want a chance to explore prestigious universities in the UK filled with diverse students?  </p>
            <p className='md:text-sm text-xs font-light '>India sends one of the highest numbers of international students to the UK for higher studies. India sent the most students to the UK in 2021/22, around 126,600 entrants. Moving to the UK might just be the golden opportunity you need to unlock a successful career. However, the cost of moving abroad can be a significant concern for you. With the right financial support from EpiCred you can make your dreams a reality!</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center '>
                Loan Eligibility Criteria <span className='text-gradient'> for Studying in UK </span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Before applying for an educational loan to the UK make sure you fulfil the following eligibility criteria. Visit the website of your lender to figure out the specific requirements, but here are some common ones</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Indian citizenship:</strong> Being a citizen of India is a common requirement.
                        </p>,
                        <p>
                            <strong>  Age:</strong> Applicants between the age of 18-35 years are preferred. This ensures that students can secure a job after completing their education.
                        </p>,
                        <p>
                            <strong>Admission into a Recognized Course:</strong> Lenders typically demand a proof of admission before lending out money. Applicants must be admitted to a recognised course or University in the UK.
                        </p>,
                        <p>
                            <strong>Co- Applicant or Guarantee:</strong> A co-applicant is usually required for loans above a certain amount.
                        </p>,
                        <p>
                            <strong>Income Stability:</strong> The listed co- applicant must have a stable source of income.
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
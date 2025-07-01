import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyStudy = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Why Choose
                <span className='text-gradient'> Germany for Higher Education?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Feeling confused about whether to move to Germany? Germany has the highest number of Indian students among their international students. There has been a drastic increase of 262% over a span of eight years in the number of Indian students who have moved to Germany. Germany offers numerous benefits, including high-quality education at affordable or even free public universities, and excellent career opportunities in a strong job market.</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Eligibility Criteria for  <span className='text-gradient'> Education Loan in Germany</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>After researching the perfect lender for you check their website to figure out the eligibility criteria for their applicants. Verify that you meet all of them before applying.</p>
            <p className='md:text-sm text-xs font-light '>While every lender has its own unique eligibility criteria listed below there are some common ones you must know before applying for an educational loan to Germany</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Citizenship:</strong> Applicants must be citizens of India to apply
                        </p>,
                        <p>
                            <strong>Proof of Admission:</strong> Applicants require a letter of admission to any course to a recognized university in Germany.
                        </p>,
                        <p>
                            <strong>Age:</strong> Applicants need to be between the ages of 18-35 years.
                        </p>,
                        <p>
                            <strong>Co-Applicant:</strong> A co-applicant with enough financial resources is required to secure an education loan to Germany.
                        </p>,
                        <p>
                            <strong>Financial Stability:</strong> Applicants need to open a blocked account with a minimum balance of €11,904 per year to prove their financial stability to German authorities.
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
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyStudy = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Why Choose
                <span className='text-gradient'> Australia for Higher Studies?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Australia has become a popular destination for international students due to its great economy, work benefits for recent graduates, and great culture. In the last year, there has been a 15% increment in the enrolment of international students in universities in Australia. The number of international students studying in Australia totalled 853,045 for the January-December 2024 period.  </p>
            <p className='md:text-sm text-xs font-semibold '>India has the second-largest population of international students in Australia, an approximate number of 1,22,391. Pursuing your dreams in Australia might unlock academic and career success for you. You can choose from 43 universities- 37 public universities, and 6 private universities in Australia for higher studies.</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center '>
                Loan Eligibility Criteria <span className='text-gradient'> for Studying in Australia</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>It is important to verify whether you meet the eligibility criteria of your lender by going through their website.</p>
            <p className='md:text-sm text-xs font-light '>While every lender has its own unique eligibility criteria listed below there are some common ones you must know before applying for an educational loan to Australia:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Citizenship:</strong> Applicants must be citizens of India to apply
                        </p>,
                        <p>
                            <strong>Proof of Admission:</strong> Applicants require a letter of admission to any course to a recognized university in Australia.
                        </p>,
                        <p>
                            <strong>Age:</strong> Applicants need to be between the ages of 18-35 years.
                        </p>,
                        <p>
                            <strong>Co-Applicant:</strong> A co-applicant with enough financial resources is required to secure an education loan to Australia.
                        </p>,
                        <p>
                            <strong>Financial Stability:</strong>  Applicants need to prove that they have enough financial resources to bear living expenses in Australia.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF]" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default WhyStudy
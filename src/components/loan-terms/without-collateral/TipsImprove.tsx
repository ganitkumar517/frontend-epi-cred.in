import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TipsImprove = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tips to Improve
                <span className='text-gradient'> Abroad Loan Approval Chances   </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Apply to Tier 1 or Tier 2 universities.</p>,
                            <p>Score well in GRE/GMAT/IELTS exams.   </p>,
                            <p>Build a strong academic and extracurricular profile.</p>,
                            <p>Choose a high-ROI course (STEM, MBA, etc.)  </p>,
                            <p>Ensure your co-applicant has a good credit score (700+)  </p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-6 '>
                Tips to Improve
                <span className='text-gradient'> Domestic Loan Approval Chances  </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Apply to Tier 1 or Tier 2 universities.</p>,
                            <p>Score well in GRE/GMAT/IELTS exams.   </p>,
                            <p>Build a strong academic and extracurricular profile.</p>,
                            <p>Choose a high-ROI course (STEM, MBA, etc.)  </p>,
                            <p>Ensure your co-applicant has a good credit score (700+)</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            <p className=' text-justify  md:text-sm text-xs  font-light '>Check out the EpiCred Website for an education loan without collateral. EpiCred works with the vision of every student can afford quality education in the UK, the US anywhere. Securing an education loan without collateral doesn’t have to be complicated. If you're academically strong and have secured admission into a reputed university abroad or domestic country, your dreams are within reach, even without any physical assets.  </p>
            <p className=' text-justify  md:text-sm text-xs  font-light '>EpiCred is here to simplify the loan journey with smart comparisons, expert advice, and end-to-end support. From understanding your eligibility to getting your loan sanctioned quickly, EpiCred helps every step of the way. So, dream big, apply smart, and let EpiCred fuel your global ambitions—no collateral needed.  </p>
        </div>
    )
}

export default TipsImprove

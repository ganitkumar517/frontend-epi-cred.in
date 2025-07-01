import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyStudy = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center '>
                Why Study
                <span className='text-gradient'> in USA?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>The US is very much in vogue at the moment for Indian students seeking abroad studies. To be precise, statistics indicate that during the 2023-24 academic year, there were around 330,000 students in American universities, a 23% increase from the previous year.  </p>
            <p className='md:text-sm text-xs font-light '>There are plenty of reasons why this country is still popular among Indian students despite the fact that the cost is very high. The most obvious reason is that the USA has 25% of the world's top 100 universities. There are many big names in this list like Oxford, MIT, NYU and Harvard. These institutions offer globally recognized degrees and enormous research opportunities. Even the ROI is very high if we compare it to the universities of other countries.</p>
            <h2 className='md:text-xl lg:text-2xl text-base lg:mt-6 md:mt-4  font-bold text-center '>
                <span className='text-gradient'> Education Loan to Study in USA:</span> Eligibility for an Indian Student
            </h2>

            <p className='md:text-sm text-xs font-light '>There are certain requirements that you will need to fulfil to be eligible for an education loan for your bachelor's, master's, diploma, or Ph.D. in the USA. These are:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            You should be at least 18 years old
                        </p>,
                        <p>
                            Confirmation of acceptance from a recognized American institution
                        </p>,
                        <p>
                            You may need to provide collateral
                        </p>,
                        <p>
                            Will need to provide a co-applicant who has minimum income requirements (in case of an unsecured loan)
                        </p>,
                        <p>
                            A strong academic background will be the icing on the cake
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
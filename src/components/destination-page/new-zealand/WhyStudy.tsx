import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyStudy = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Why Should You Study
                <span className='text-gradient'> in New Zealand?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>New Zealand is a good destination for higher studies because its strong education system will make sure that you get not only theoretical knowledge but also practical experience. There are eight state-funded universities that are ranked in the top 3% worldwide. Learning in these universities means that you will get more than enough research facilities.  </p>
            <p className='md:text-sm text-xs font-light '>You will also have the chance to work post your graduation, which will give you some experience in a global market, and the skills you will gain here will help you throughout your career.</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center '>
                <span className='text-gradient'> Education Loan to Study in New Zealand: Eligibility </span>  for an Indian Student
            </h2>

            <p className='md:text-sm text-xs font-light '>You will need to meet the following criteria to be eligible for an education loan to study in New Zealand:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            You should be at least 18 years old
                        </p>,
                        <p>
                            Will have to provide collateral (in case of a secure loan)
                        </p>,
                        <p>
                            Should have a co-applicant who has minimum income requirements (in case of an unsecured loan)
                        </p>,
                        <p>
                            A strong academic background will be an added advantage
                        </p>,
                        <p>
                            Need to have an offer letter from a recognized university in New Zealand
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
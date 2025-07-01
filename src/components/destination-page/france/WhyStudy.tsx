import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyStudy = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Why Choose
                <span className='text-gradient'> France for Higher Education?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>The popularity of France is growing as an education destination among international students from all around the world. As of last year, a total number of 10,000 Indian students had enrolled in France. French authorities are welcoming more and are targeting 30,000 Indian students by 2027. </p>
            <p className='md:text-sm text-xs font-light '>International students have access to world-class universities and institutions and get global recognition once they graduate. A comparatively lower tuition and living expenses attract students from all around the world. The innumerable opportunities in France might just change your life!</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Loan Eligibility Criteria    <span className='text-gradient'> for Studying in France  </span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Verify whether you meet the eligibility criteria before applying for an education loan to France.  </p>
            <p className='md:text-sm text-xs font-light '>Some common criteria set by financial institutions are:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>Have an Indian citizenship</p>,
                        <p>
                            Must be between the ages of 18-35 years
                        </p>,
                        <p>
                            The applicant should have completed a 12th or a diploma
                        </p>,
                        <p>
                            The applicant should pursue a graduate or postgraduate degree or a PG diploma in professional education
                        </p>,
                        <p>The applicant should have applied to a listed, recognised, and accredited institute in India or abroad</p>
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
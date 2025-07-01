import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyStudy = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Why Study
                <span className='text-gradient'> in Ireland?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>We can say Ireland is one of the top spots for students and for obvious reasons. If we talk about Trinity College Dublin, University College Dublin, and University College Cork, these universities are among the top universities globally. This is why a degree from an Irish university is very much respected. Also, Ireland is a country where English is spoken predominately and almost every course is taught in English only. Thus, an international student does not need to learn a different language, eliminating the language barrier. </p>
            <p className='md:text-sm text-xs font-light '>In addition to these two factors, another compelling reason to choose Ireland is the opportunity to stay back and work after graduation. After the completion of your program, if you start working there, and your job role falls in the Critical Skills Occupations List of the Ireland government, you can apply for permanent residency after just two years.</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center mt-6 '>
                Education Loan to Study in Ireland: <span className='text-gradient'> Eligibility for an Indian Student  </span>
            </h2>

            <p className='md:text-sm text-xs font-light '>There are certain eligibility criteria that you must meet in order to apply for an education loan for Ireland as an Indian student. Go through this list:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong> Nationality:</strong> Applicant should be a citizen of India
                        </p>,
                        <p>
                            <strong> Age:</strong> The applicant must be at least 18 years old
                        </p>,
                        <p>
                            <strong>Admission:</strong>  Applicant must have an offer letter from a recognized university in Ireland.
                        </p>,
                        <p>
                            <strong>Collateral Requirement:</strong>  If an individual is applying for a secured loan, he/she will have to provide collateral and if it is an unsecured loan, he/she needs to have a co-applicant..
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
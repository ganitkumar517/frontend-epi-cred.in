import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const EligibilityCriteria = () => {
    return (
        <div className='flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20 '>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Eligibility Criteria for Loans
                <span className='text-gradient'> Without a Co-Applicant</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs font-light '>
                Not all applicants get a loan without a co-signer. In most cases, you need to meet the following criteria:
            </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Academic Performance and Admission to Recognized Institutions: </strong>Your previous academic performance should be excellent, and it should be consistent. The institution you are going to for your studies will also make a difference. If the university is top-ranked, the chances will be much higher. </p>,
                            <p><strong>Future Earning Potential and Course Selection: </strong>The courses with high employability or high ROI are often preferred by lenders. These typically include STEM fields, MBA programs, and similar high-demand courses.</p>,
                            <p><strong>Creditworthiness of the Student (If Applicable:</strong>  In some cases, students with a credit history (part-time work, credit cards, etc.) may be evaluated based on their own credit score.  </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default EligibilityCriteria

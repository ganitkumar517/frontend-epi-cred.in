import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const EligibilityCriteria = () => {
    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center '>
                Eligibility criteria for
                <span className='text-gradient'> IDFC First Bank </span>
            </h2>
            <div className='lg:px-20 md:px-10 px-4 mt-6'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>  Indian Citizenship Required:</strong> Both the applicant and co-applicant must be Indian citizens; NRIs are also eligible.</p>,
                            <p><strong>Minimum Age – 18 Years:</strong>   The applicant must be at least 18 years old at the time of applying.</p>,
                            <p><strong>Admission Confirmation:</strong> Must have secured admission into a recognized course or institution abroad or in India.</p>,
                            <p><strong>Pre-Admission Sanction Option: </strong> If admission is pending, a pre-admission sanction loan can be availed.</p>,
                            <p><strong>Resident/NRI Status:</strong>    Applicants can either be Indian residents or non-resident Indians (NRIs).</p>,
                            <p><strong>   Required Academic Qualifications: </strong> Must have completed all pre-requisite qualifications for the intended course.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start md:gap-4 gap-2">
                                <CheckCircleIcon className="text-[#0066FF]" />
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

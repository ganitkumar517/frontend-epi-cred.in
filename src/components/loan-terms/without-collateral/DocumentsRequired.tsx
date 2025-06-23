import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const DocumentsRequired = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center '>
                Documents
                <span className='text-gradient'> required</span>
            </h2>

            <p>For an education loan without collateral requires a checklist of documents is required; here is the list of documents below:  </p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>

                            <strong>Admission letter from the foreign university  </strong>
                        </p>,
                        <p>

                            <strong>Academic records (10th, 12th, graduation)  </strong>
                        </p>,
                        <p>

                            <strong>Passport and visa copy  </strong>
                        </p>,
                        <p>

                            <strong>Co-applicant’s income proof (salary slips, ITRs, Form 16)  </strong>
                        </p>,
                        <p>

                            <strong>Co-applicant’s bank statements (last 6 months)  </strong>
                        </p>,
                        <p>

                            <strong>KYC documents for both the applicant and the co-applicant  </strong>
                        </p>,
                        <p>

                            <strong>Statement of cost of study (from the university)  </strong>
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default DocumentsRequired
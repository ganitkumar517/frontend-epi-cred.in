import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormCountry from '@/components/common/ClaimFormCountry';

const GeneralDocuments = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                General Documents for all
                <span className='text-gradient'> education loans (Domestic/International) </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light '>
                Here is the list of General documents, so prepare before applying for the education loan.
            </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Identity and Address Proof (KYC Documents)</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Identity Proof: </strong>  Aadhaar Card, PAN Card, Passport, Voter ID, or Driving License.</p>,
                            <p><strong>Address Proof: </strong>  Utility bills, rental agreements, or any of the above documents with the current address. </p>,
                            <p><strong>Passport-Sized Photographs: </strong> Recent colored photographs of both applicant and co-applicant.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF]   w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Academic Records</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Class 10- and 12-mark sheets and certificates.",
                            "Graduation or post-graduation mark sheets and degree certificates.",
                            "Entrance exam scorecards (e.g., GRE, GMAT, TOEFL, IELTS, CAT); this is the general SBI education loan eligibility criteria or any public bank criteria.",
                            "An admission letter from the educational institution.",
                            "Detailed fee structure provided by the institution, generally these are the documents required for education loan in SBI or any other bank."
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Documents required for Co-applicant:</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Identity Proof: </strong> PAN Card. Aadhar card or Passport.</p>,
                            <p><strong>Address Proof:  </strong>  Aadhar Card, Utility Bill, Passport or Voter ID. </p>,
                            <p><strong>Income Proof: </strong> Latest 6 months bank statement, salary slip of salaried individual, Income tax returns last 2 years, and additional documents may be required, depending on the bank’s policies.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF]   w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        </div>
    )
}

export default GeneralDocuments

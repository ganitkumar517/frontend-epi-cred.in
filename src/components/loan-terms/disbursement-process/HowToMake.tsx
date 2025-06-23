import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormCountry from '@/components/common/ClaimFormCountry';

const HowToMake = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                How to Make
                <span className='text-gradient'> Loan Disbursement Easy </span>
            </h2>

            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    {/* <p className='md:text-base text-xs font-bold py-4'>Identity and Address Proof (KYC Documents)</p> */}
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Early Planning:  </strong>You should initiate the disbursement process well before the fee payment deadlines</p>,
                            <p><strong>Accurate Documentation:  </strong>  Do not forget to make sure all submitted documents are complete and accurate because mistakes can lead to rejection </p>,
                            <p><strong>Regular Follow-ups: </strong> Maintain regular communication with your bank to track the status of your disbursement</p>,
                            <p><strong>Understand Terms:  </strong> It is very important to familiarize yourself with the bank's disbursement policies and procedures because this helps ensure a smoother process and avoid delays.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default HowToMake

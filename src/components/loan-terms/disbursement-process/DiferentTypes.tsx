import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormCountry from '@/components/common/ClaimFormCountry';

const DifferentTypes = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Different Types of
                <span className='text-gradient'> Education Loan Disbursement </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Partial Disbursement</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p> In this case, the education loan is split into little bits. You receive the money in bits as you fulfill specific requirements. In education loans, these requirements may be passing each semester, reaching a specific grade point average, or passing a specific number of courses.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5 " />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 mt-6 '>
                    <p className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Full Disbursement</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "In full disbursement, you get the whole amount of the loan to your bank account at once. This means that you will get all the money that you would need while studying from tuition fees to your living expenses.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 mt-6 '>
                    <p className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Direct-to-Institution Disbursement</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Common in education loans, this method ensures that tuition and fees are paid directly to the university, reducing misuse of funds. This is done to make sure that the loan taken is being used for the right purpose and is not being used for anything else.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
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

export default DifferentTypes

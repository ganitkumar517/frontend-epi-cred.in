import React from 'react'
import SendIcon from '@mui/icons-material/Send';

export default function RepaymentOption() {
    return (
        <div className='mt-12'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                <span className='text-gradient'>Repayment </span>  Options
            </h2>

            <div className="flex flex-col gap-6 lg:px-20 md:px-10 px-4 ">
                <p className='md:text-sm text-xs font-light pt-6'>Students can pay back their Auxilo education loan by various listed ways:</p>

                <div className="grid grid-cols-1   gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-base text-sm font-normal'>Electronic Clearing Service (ECS)</p>
                    {[
                        "A convenient auto-debit facility that ensures timely EMI payments directly from your bank account."
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4 font-light">
                            <SendIcon className="text-[#660038]  w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1  gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-base text-sm font-normal'>Post-Dated Cheques</p>
                    {[
                        "Pre-signed cheques dated for future EMI due dates, used as a repayment method for education loans."
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4 font-light">
                            <SendIcon className="text-[#660038]  w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1   gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-base text-sm  font-normal'>Online Transfers</p>
                    {[
                        "Hassle-free digital payments through net banking or UPI to repay your Auxilo education loan securely and on time.",
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4 font-light">
                            <SendIcon className="text-[#660038]  w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

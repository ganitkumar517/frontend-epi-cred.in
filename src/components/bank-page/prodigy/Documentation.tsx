import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Documentation = () => {
    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
                Documentation Checklist for
                <span className='text-gradient'> Prodigy Student Loans</span>
            </h2>
            <div className='lg:px-20 md:px-10 px-4'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <p className='md:text-base text-xs font-bold py-4'>For applicants</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "A copy of your valid passport in a clearly readable format ",
                            "A selfie to confirm your identity to match your provided passport ",
                            "Any address proof like bank statements, utility bills, rental agreements, income tax returns, or telephone bills ",
                            "An official letter, I-20 form, or email from your university confirming your admission",
                            "A credit report from a recognized credit bureau in your country ",
                            <p><strong>For full-time students currently employed:</strong>  last 3 months’ salary slips (within the last 6 months) and a corresponding bank statement</p>,
                            <p><strong>For part-time students:</strong>  3 months’ recent salary slips (within last 4 months) and 1 month’s bank statement</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-9 '>
                    <p className='md:text-base text-xs font-bold py-4'>For co-signer</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Valid passport",
                            "An official residential document dated within the last 3 months showing the co-signer’s full name and current address (passport is not supported as proof of address)",
                            "Last 3 months’ salary slips that should be dated within the last 4 months (if employed)",
                            "Last 3 months’ invoices with corresponding bank statements or most recent tax certificate (if self-employed)",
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

export default Documentation

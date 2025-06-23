import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Types = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Types of  <span className='text-gradient'>Acceptable Collateral  </span>
            </h2>
            <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5  '>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <h3 className='lg:text-xl md:text-base text-sm font-semibold pb-2 text-[#02347d]'>Tangible Assets </h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Residential property (house, flat, plot) </p>,
                            <p>Commercial property (non-agricultural land)  </p>,
                            <p>Evaluated by a bank-approved property assessor. </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <h3 className='lg:text-xl md:text-base text-sm font-semibold pb-2 text-[#02347d]'> Intangible Assets </h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Fixed Deposits (FDs) with the same lender  ",
                            "Life Insurance Policies (LIC) with a defined maturity ",
                            "Government bonds or NSC certificates ",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <h3 className=' lg:text-xl md:text-base text-sm font-semibold pb-2 text-[#02347d]'>Third-Party Collateral</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Assets pledged by a relative or friend on your behalf (with original documents) ",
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

export default Types

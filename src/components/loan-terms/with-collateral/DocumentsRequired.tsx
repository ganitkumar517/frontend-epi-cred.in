import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const DocumentsRequired = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center '>
                Documents Required for
                <span className='text-gradient'> Collateral Loans   </span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='lg:text-xl md:text-base text-sm font-semibold pb-2 text-[#02347d]'>General Documents: </h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            Registered sale deed
                        </p>,
                        <p>
                            Approved construction plan
                        </p>,
                        <p>
                            Chain of ownership documents (last 30 years)
                        </p>,
                        <p>
                            Latest property tax receipt
                        </p>,
                        <p>
                            Occupancy proof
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
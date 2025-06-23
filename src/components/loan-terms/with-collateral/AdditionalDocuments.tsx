import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const AdditionalDocuments = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Additional Documents  <span className='text-gradient'> (Based on City) </span>
            </h2>
            <div className='grid md:grid-cols-3 gap-5  '>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <h3 className='lg:text-xl md:text-base text-sm font-semibold pb-2 text-[#02347d]'>Mumbai/Pune: </h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>NA order </p>,
                            <p>Share certificate  </p>,
                            <p>CIDCO/MHADA transfer letter  </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='lg:text-xl md:text-base text-sm font-semibold pb-2 text-[#02347d]'>Hyderabad: </h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "7/12 extract ",
                            "Encumbrance certificate ",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='lg:text-xl md:text-base text-sm font-semibold pb-2 text-[#02347d]'>Bengaluru: </h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "RTC  ",
                            "Conversion order ",
                            "Khata certificate "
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

export default AdditionalDocuments

import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Breakdown = () => {


    return (
        <div className='flex flex-col gap-6 '>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Breakdown of Main   <span className='text-gradient'> Study Abroad Expenses</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Understanding what makes up your total cost is essential. Here are the main components you should account for:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Tuition Fees </h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "This is the largest proportion and differs according to course, university, and country. Engineering courses and MBAs cost more in tuition fees than Arts or Humanities.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Accommodation</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Depending on whether you live on-campus, rent a private apartment, or opt for a homestay, your cost will vary. You’ll also need to factor in utilities like electricity, internet, and water.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Food and Dining</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Cooking at home is a cost-saving option, although eating out is more likely to strain your finances. Personal dietary preferences and availability of Indian food are also factors in this equation. ",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Transportation</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Your daily commute also adds up. Some cities offer student discounts on public transport, which can save you money.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Miscellaneous Expenses</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>This includes: </p>,


                            ,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                        <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 md:text-sm text-xs ">
                            <li>Study materials and supplies</li>
                            <li>Personal expenses</li>
                            <li>Leisure and travel</li>
                            <li>Health insurance </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Breakdown;

import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const OneTimeCost = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                One-time costs in
                <span className='text-gradient'> USA for a Student</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Health Insurance</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            Health insurance is compulsory for international students. Some universities provide health insurance to their students. Universities generally provide plans costing between $500 and $1,500 per year.<br />
                            Here are the top 5 Health insurance plans for international students in the USA :
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <ul className="list-disc list-inside md:text-sm text-xs space-y-1 mt-2 pl-6 ">
                    <li>Patriot Exchange Program</li>
                    <li>Exchange Guard</li>
                    <li>Student Health Advantages</li>
                    <li>Student Secure</li>
                    <li>Navigator Student</li>
                </ul>
                <p className='md:text-sm text-xs  mt-3 pl-6'>It’s important to have coverage to avoid high medical costs in case of illness or emergencies.  </p>
            </div>

            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Visa Application Fees</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            The visa fee is a mandatory charge for students applying for the F-1 student visa. The cost of the visa application fee is approximately $185. This is a one-time payment made before you travel to the USA.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className='md:text-sm text-xs list-disc font-semibold pt-3'>What is F-1 Visa? </p>
                <p className='md:text-sm text-xs pb-6'>       F-1 visa is a non-immigrant visa for students issued by USA government. The visa is for students who wish to pursue academic studies in the USA. </p>
                <CTAButton description='Students who wish to pursue academic studies in the USA. For more information.' buttonText=' Visa For USA' onClick={() => { }} />
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Fight Tickets</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            The flight tickets are a one-time expense depending on how often you travel home and other places.  The minimum flight charges from India to USA starts from the INR 41,000.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Personal and Miscellaneous Expenses  </h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            The personal and miscellaneous expenses are most of them not counted, but it's good to add these things for better budget planning and management.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <ul className="list-disc list-inside md:text-sm text-xs space-y-1 mt-2 pl-8">
                    <li>Clothing, entertainment, and social activities  </li>
                    <li>Books and study materials    </li>
                    <li>Unexpected expenses or travel  </li>
                </ul>
            </div>


        </div>
    )
}

export default OneTimeCost
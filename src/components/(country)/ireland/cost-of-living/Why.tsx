import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Why = () => {


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Why Understanding the  <span className='text-gradient'> cost of living in Ireland is Important? </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The cost of living in Ireland can help you figure out how to manage your money better. Like students prefer public transport in Ireland, because it is reliable and well-connected, so you don’t necessarily need to buy your own vehicle. But if you still prefer having one, you can go for an eco-friendly option like a bicycle, which is cheaper and easier to maintain.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The same goes for accommodation. Choosing off-campus or on-campus makes a slight difference to your budget, even if the location plays an important role in deciding the cost of living. Planning your finances with all this in mind helps you avoid stress later. Understanding these things early so, you can plan better and choose what fits your budget and lifestyle.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-semibold'>
                Key reasons why it matters:
            </p>

            <ul className="list-disc pl-6 text-justify  md:text-sm text-xs  font-light">
                <li>Helps you plan a realistic budget</li>
                <li>Avoids surprise expenses and financial stress</li>
                <li>Guides you in choosing affordable accommodation and lifestyle</li>
                <li>Assists in finding the right scholarships or financial aid</li>
                <li>Makes settling in Ireland easier and more comfortable</li>
            </ul>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center md:mt-6 mt-4'>
                Average Monthly <span className='text-gradient'> Living Expense in Ireland </span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>Indian students can expect to spend €800 to €1,200 per month, depending on lifestyle and city.</p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>

    )
}

export default Why


import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';


const Why = () => {


    return (
        <div className='flex flex-col gap-6  lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Why Understanding the  <span className='text-gradient'> cost of living in Canada is Important? </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Understanding the cost of living is not only important to understand the expense, but also helps in multiple ways, including:
            </p>
            <ul className="list-disc pl-6 text-justify  md:text-sm text-xs  font-light">
                <li>Prepare a realistic budget plan.</li>
                <li>Find the right place to live and what suits your budget.</li>
                <li>Understanding the essential costs helps to avoid running out of money.</li>
                <li>Plan and set savings goals for better budget management.</li>
                <li>Reduce unwanted mental stress, so you can confidently and easily manage your cost of living in Canada.</li>
            </ul>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center md:mt-6 mt-4'>
                Average Monthly <span className='text-gradient'> Living Expense in Canada </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light '>
                The average monthly living expenses in Canada are around CAD 1,000 to CAD 1,500 per month ( INR 62569 to 93,800), according to the real data analysis by experts.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The detailed list of average monthly living expenses in Canada
            </p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Food:</strong> Food, including the cost of 2 meals and one breakfast. Many students make their food, and some eat out; it depends on the students and their daily habits of eating.
                        </p>,
                        <p>
                            <strong>Transportation:</strong> Transportation costs mainly depend on the 2 major factors: the type of transport (Bike, car, public transport), and the College distance from the place you live.
                        </p>,
                        <p>
                            <strong>Accommodation:</strong> Many universities offer on-campus accommodation, which is a much cheaper option as compared to a rental apartment.
                        </p>,
                        <p>
                            <strong>Miscellaneous Monthly Expense:</strong>  Monthly miscellaneous expenses like stationery, personal healthcare essentials, and entertainment expenses also affect the average monthly expense.
                        </p>,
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


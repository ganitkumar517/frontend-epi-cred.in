import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';


const Why = () => {


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Why Understanding the  <span className='text-gradient'> cost of living in USA is Important? </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The USA is one of the developed countries in the world, renowned for its strong economy and diverse culture. It is also known for its quality education and top preferences among international students. When we are planning to study in the USA, it's important to understand the cost of living for international students. Let's understand the factors affecting the cost of living like Location, lifestyle, type of accommodation, transportation, personal expense etc. In this article we will find out the cost of living in the USA and get to know about the factors, pro & cons of living in USA, and tips you should do and avoid these mistakes to make your cost-of-living budget friendly.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>Overview of studying in the USA and the importance of understanding living expenses.  </p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center md:mt-6 mt-4'>
                Average Monthly <span className='text-gradient'> Living Expense in USA </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The average monthly cost of living in the USA depends on the monthly expenses like accommodation rents, food and groceries, transportation, and miscellaneous & personal expenses.  The average monthly expense of the students is around INR 97,600 without rent.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Here is a list of expenses that depend on the cost of living in the USA:
            </p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Food:</strong>  Food is an essential need and a major component of the average monthly living expenses.  The cost of food depends on eating habits, eating out, or cooking at home. Many universities offer on-Campus accommodation which includes three meals.
                        </p>,
                        <p>
                            <strong>Transportation:</strong>  The cost of transportation is also one of the factors which affect monthly expenses. Transportation costs may vary depending on the choice of commute like public transport, own vehicle – bike, car etc.
                        </p>,
                        <p>
                            <strong>Miscellaneous expenses</strong>   include the cost of stationery, clothing, and entertainment per month. It usually depends on lifestyle and spending habits.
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


import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';


const BreakDown = () => {



    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Breakdown of Key
                <span className='text-gradient'> Living Costs in New Zealand</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Housing</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs  py-3">A large share of the average monthly spend relies on accommodation. International students can obtain a range of accommodations in New Zealand, two of which are the most sought-after by most. These include the following –</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>On-campus Housing Facility:</strong> The University offers campus hostels, dorms, or residences as on-campus housing facilities to foreign students. The majority of on-campus residential facilities are located inside the university's main campus, but some facilities are offered at a very short walk from the main campus building. The prices of the on-campus residential facilities range from NZD 400 to NZD 800, which equates to INR 20,000 to INR 40,000 on a monthly payment rate.
                        </p>,
                        <div>
                            <p><strong>Off-Campus Facilities:</strong> The off-campus accommodation facility is more convenient and private. Off-campus accommodation facilities are offered in the shape of rental flats, houses, shared flats, and others, which are furnished, semi-furnished, and unfurnished.</p>
                            <p>Students have freedom of choice of either living independently or living in apartments or rooms with their friends. Moreover, students are also required to sign a tenancy agreement. The total expense for off-campus accommodations, like renting apartments, is NZD 400 – NZD 1200 per month.</p>
                        </div>
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Food and Groceries Expenses</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs py-3">Besides the housing, the other component that affects the cost of living in New Zealand is the expenditure on daily food and groceries. Students often go out on dinners or short breaks, some of the students invest in the meal plan, or some choose to prepare their food, which costs differently based on their choices.</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong> Meal Plans:</strong> The average monthly cost is around AUD 250 -50,0, depending on the university and the type of plan chosen.
                        </p>,
                        <p>
                            <strong>Cooking at Home:</strong> Cooking your meals is one of the most cost-effective and customizable ways to manage your food expenses in Australia. Most students living in shared rentals or apartments choose this option. It's not a savings account of money, but it promotes healthy eating habits.
                        </p>,
                        <p>
                            <strong>Eating Out:</strong> It can be feasible to dine out in Australia and have a social experience. If one wishes to have a coffee from a cafe, food from a fast-food chain, or a meal from a restaurant, there are numerous options.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Transport & Travel Costs</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs py-3'>There are various private and public transportation options available for international students in France, which are as follows –</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Public transport pass:</strong> Choosing public transport for travelling purposes is the most cost-effective travel option for international students. It is affordable and easy for the students. Students pay NZD 120 to NZD 240 per month in major cities for public transport. Students also provide student travel cards that can offer attractive discounts on trains, buses, and ferries.
                        </p>,
                        <p>
                            <strong>Own Vehicle:</strong> Other students, particularly those who live further away from campus or in locations with poor public transportation, will ride a bike or own a personal vehicle. Cycling is a favorite with cash-conscious students who wish to be active as well—most campuses have cycle infrastructure and bike racks. But if you do choose to drive, bear in mind that there are more costs involved, including fuel, insurance, rego fees, car servicing, and parking fees.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Health Insurance</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs '> It is compulsory for all international students. The approximate health insurance cost is NZD 50 to NZD 100 per month and may vary.</p>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Lifestyle & Miscellaneous Expenses</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs '> Entertainment, shopping, and personal care can cost NZD 200–300/month, depending on your habits. </p>
                <p className='md:text-sm text-xs '>Examples include:</p>
                <ul className="list-disc pl-6 text-justify md:text-sm text-xs mt-2  space-y-3">
                    <li>Weekend outings</li>
                    <li>Salon visits</li>
                    <li>Streaming subscriptions</li>
                    <li>Gym</li>
                </ul>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Utilities and other Bills</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs '> Living in a Hostel or on-campus apartment, generally all the costs are included in the accommodation; students do not need to pay a separate bill like electricity, water, gas, etc. But if you are living off-campus apartment cost can be NZD 50 to NZD 200 per month.</p>
            </div>
        </div>
    )
}

export default BreakDown
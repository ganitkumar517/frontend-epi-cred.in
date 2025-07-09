import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';


const BreakDown = () => {



    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Breakdown of Key
                <span className='text-gradient'> Living Costs in France</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Accommodation</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs  py-3">Planning to study in France and want to know the housing options available there, then we can ensure that there are many options available, which include</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>On-Campus Housing:</strong> The French government manages the University residences of France universities and colleges. The options are available in single rooms, double, and triple sharing with all essential facilities including laundry, cafeteria, lounges, sports arena, and many others. The rooms are cozy and comfortable, offering their residents a home-like environment. Cost-wise, they are affordable, and students can expect to pay between €150 and €400 per month.
                        </p>,
                        <div>
                            <p><strong>Off-Campus:</strong> There are many options available in the off-campus housing, which are as follows –</p>
                            <ul className="list-disc pl-6 text-justify md:text-sm text-xs mt-2  space-y-3">
                                <li>
                                    <strong>Private Student Residences:</strong> International students can also choose private student residences in France. These residences are built in a modern design that offers an aesthetic place to live a vibrant student life. Students also get private bathrooms and kitchen facilities with these residences. There are many facilities available for international students, like Wi-Fi, a gym, study rooms, laundry, and others. The average cost of these housing options is around €500 – €800 per month.
                                </li>
                                <li>
                                    <strong>Shared Apartments:</strong> Shared apartments or Colocation is also one of the top choices of international students. This is housing which comes with spacious rooms, shared utilities, and more privacy. Students can get these facilities for around €400 – €700 per month.
                                </li>
                                <li>
                                    <strong>Studio Apartments & Homestays:</strong> Other off-campus housing is available in the form of studio apartments and homestays. International students can choose either to live in small private apartments through studio apartments or can also explore living with a French family through the homestay options. The studios are usually unfurnished and require high deposits from the tenants; on the other hand, homestays are cost-effective and also allow students to share culture and language with the French people. Studio will cost between €500 – €900 per month, whereas homestays are available at the cost of between €300 – €600 per month.
                                </li>
                            </ul>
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
                <p className="md:text-sm text-xs py-3">To break down the food cost, first, understand what option is preferable to you. If you are living in on-campus accommodation, you don't have to worry about food, because generally universities include food in their accommodation. Let's explore all the options to understand the actual cost of food:</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong> Meal Plans:</strong> Generally, meals are included in on-campus accommodation. If you are planning to live in on-campus housing, check the facilities included in the housing.
                        </p>,
                        <p>
                            <strong>Cooking at Home:</strong> The cheapest and healthiest option for the students, you can make food according to your preferences and choices.
                        </p>,
                        <p>
                            <strong>Eating Out:</strong> It's good to eat once a month in a restaurant and cafe, but daily eating out isn’t a great idea, not only because it increases your budget but also bad impact on health.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Transportation Options for International Students in France</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs py-3'>There are various private and public transportation options available for international students in France, which are as follows –</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Public transport pass:</strong> France has a top public transportation infrastructure to ease the lives of its people. The well-developed and modern transport infrastructure, especially in cities like Paris and Lyon, is available in the form of subways and metros. Also, the extensive bus and train network has covered most of the large and medium-sized cities. Students can apply for the monthly student pass, which will cost around €30 – €75 per month.
                        </p>,
                        <p>
                            <strong>Private transportation:</strong> International students can go for private transportation options, like bicycles or cars, to explore the city during their student life. There are options for rental bikes, where students can rent a bicycle which costs around €10–€20 per month with a student discount. Bicycles are the best option to travel in France as it is budget budget-friendly, affordable, and such a great way to explore. On the other hand, cars can be an expensive option, best for those who can afford it.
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
                <p className='md:text-sm text-xs '>For international students studying in France mandatory to get health insurance, either public or private. Some universities include health insurance in their fees; always check before applying for health insurance. Students get health insurance through a European Health Insurance Card.</p>
            </div>
        </div>
    )
}

export default BreakDown
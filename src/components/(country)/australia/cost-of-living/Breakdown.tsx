import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const BreakDown = () => {
    const accommodationTable = [
        { type: 'University Dorm (On-campus)', aud: '600 – 1,000', inr: '₹33,000 – ₹55,000' },
        { type: 'Shared Apartment (Off-campus)', aud: '500 – 800', inr: '₹27,500 – ₹44,000' },
        { type: 'Private Studio/Flat', aud: '1,000 – 1,800', inr: '₹55,000 – ₹99,000' },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Breakdown of Key
                <span className='text-gradient'> Living Costs in Australia</span>
            </h2>
            {/* Accommodation Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Accommodation</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p><strong>Accommodation Facilities</strong></p>
                <p className="md:text-sm text-xs py-3" >Housing costs are an important feature in the cost of living. It can be expensive for some large cities, such as Sydney and Melbourne, or other places. Moreover, the price will change according to the students' choice of housing, such as whether they choose off-campus or on-campus lodging.</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p><strong>On-Campus Options:</strong> Australian institutions provide their students, particularly their international students, with on-campus infrastructure. Australian universities charge between AUD 800 and AUD 1,400 a month for on-campus choices.</p>,
                        <p><strong>Off-Campus choices:</strong> Students have the opportunity to investigate off-campus choices, which include independent apartments, communal residences, homestays, and study abroad programs. Each month, the off-campus options will cost between AUD 600 and AUD 1,200.</p>
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                    <TableContainer component={Paper} className='!rounded-none'>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="accommodation table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Accommodation Type', 'Average Monthly Cost (AUD)', 'Approx. Monthly Cost (INR)'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {accommodationTable.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.type}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.aud}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.inr}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
                <p className='my-3 text-xs md:text-sm'>Most students share a flat or with others to cut down on rent. It's more social too, and you learn how to manage things on your own — from laundry to lightbulbs!</p>
            </div>

            {/* Food & Groceries Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Food & Groceries</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs py-3">Food is an essential thing for living. The cost of food in every country is comparable; the cost of food depends on the student's preference and lifestyle. There are a lot of options available for the food. The cheapest option for food is eating at home or on-campus mess or food.</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p><strong>Meal Plan:</strong> Generally, on-campus includes the canteen and mess facilities for their students. The on-campus accommodation facilitates the mess/canteen plan, including the housing fees.</p>,
                        <p><strong>Cooking at home:</strong> Making your food not only saves your money but also the habit of making and eating healthy food. The groceries cost per month is around AUD 300 to 600, which is much cheaper than eating out.</p>,
                        <div>
                            <p><strong>Eating Out:</strong> Eating out frequently may not only increase expenditure but also increase health issues in the future, like diabetes, high blood pressure, etc. Eating twice a month is generally fine, but eating frequently is overwhelming.</p>
                            <ul className="list-disc pl-6 text-justify md:text-sm text-xs  mt-2">
                                <li>Lunch outside: AUD 10–15</li>
                                <li>Dinner at a café: AUD 20–30</li>
                            </ul>
                        </div>,
                        <p className="md:text-sm text-xs"><strong>TIPS:</strong> Shopping at ALDI or local Indian stores helps stretch your money. Plus, cooking with your flatmates is a great way to bond.</p>
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>


            {/* Travel and Daily Transport Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Travel and Daily Transport</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs py-3">The cost of transportation depends on the student's preference and the location of the university, far from the accommodation.</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p><strong>Public Transport:</strong> Australia has reliable public transport systems, and students get discounts. Good public transportation makes it a better choice to choose buses and trains over your vehicle. Students get a major student pass to travel unlimited any road from one place to another, which costs around AUD 100 to 200 per month.</p>,
                        <p><strong>Own Vehicle:</strong> In many cities of Australia, the eco-friendly bikes are quite cheap, and these bikes are a flexible way to commute and promote sustainability, so eco-friendly bikes are a good option. If you take a taxi or Uber, which costs you around AUD 20 to AUD 50.</p>,
                        <p><strong>Pro tip:</strong> Register for your student transport card as soon as you can — those discounts help!</p>
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>


            {/* Healthcare and Student Insurance Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Healthcare and Student Insurance</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs pb-6" >All international students must get Overseas Student Health Cover (OSHC). The cost of OSHC is generally around AUD 500–650 per year. The healthcare insurance includes basic facilities like basic hospital care, medication, visits, etc. Most of the Australian universities include Health insurance in their fees.</p>
                <CTAButton description='Still confused regarding health insurance? Check out the best Health insurance in Australia.' buttonText='Health insurance in Australia' onClick={() => window.location.href = "/health-insurance"} />
            </div>
            {/* Utilities & Other Bills Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Utilities & Other Bills</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs ">If you're not in a fully inclusive flat, you'll pay for these separately:</p>
                <ul className="list-disc pl-6 text-justify md:text-sm text-xs space-y-1 py-3">
                    <li>Electricity & Water: AUD 100–150/month</li>
                    <li>Internet/WiFi: AUD 60–80/month</li>
                    <li>Phone/Sim Plan: AUD 30–50/month</li>
                </ul>
            </div>
            {/* Lifestyle and Extra Stuff Section */}
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Lifestyle and Extra Stuff</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='mt-2 text-xs md:text-sm'>Everyone needs a little downtime — and some fun too.</p>
                <ul className="list-disc pl-6 text-justify md:text-sm text-xs py-3 space-y-1">
                    <li>Movies & outings: AUD 100–150</li>
                    <li>Gym membership: AUD 50–70</li>
                    <li>Clothes, personal care, occasional gifts: Variable</li>
                </ul>
                <p className=' text-xs md:text-sm'>Budget for the extra, even if it's just a coffee with friends or a short trip.</p>
            </div>
        </div>
    )
}

export default BreakDown
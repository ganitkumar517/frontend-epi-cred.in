import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const BreakDown = () => {

    const tableData = [
        { costType: 'Meal Plan (Campus) ', amountEUR: '€100–€150 ', amountINR: '₹8,850–₹13,275 ' },
        { costType: 'Cooking at Home ', amountEUR: '€150–€250 ', amountINR: '₹13,275–₹22,125 ' },
        { costType: 'Eating Out (Occasionally) ', amountEUR: '€50–€100 ', amountINR: '₹4,425–₹8,850 ' },
    ]

    const tableDatas = [
        { costType: 'Public Transport (with Student Leap Card) ', amountEUR: '€50 – €70 ', amountINR: '₹4,425 – ₹6,195 ' },
        { costType: 'Public Transport (without Student Card) ', amountEUR: '€80 – €120 ', amountINR: '₹7,080 – ₹10,620 ' },
        { costType: 'Biking (Second-hand cycle – one-time cost) ', amountEUR: '€80 – €150 (one-time) ', amountINR: '₹7,080 – ₹13,275 ' },
    ]

    const tableDatass = [
        { costType: 'Shared Utilities (Electricity, Heating, Waste, etc.) ', amountEUR: '€100 – €150 ', amountINR: '₹8,850 – ₹13,275 ' },
        { costType: 'Internet (Home Wi-Fi)  ', amountEUR: '€30 – €50 ', amountINR: '₹2,655 – ₹4,425 ' },
        { costType: 'SIM & Mobile Data Plan  ', amountEUR: '€15 – €30  ', amountINR: '₹1,325 – ₹2,655 ' },
    ]



    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Breakdown of Key
                <span className='text-gradient'> Living Costs in Ireland</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Accommodation</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>On-Campus Housing:</strong> The university of Ireland provides on-campus accommodation for its students nearby the college. On-campus housing is generally a good option for the students because it's quite cheap and not away from the college. The on-campus housing costs a student around €800 – €1,000/month (includes utilities in most cases).
                        </p>,
                        <p>
                            <strong>Off-Campus:</strong> The off-campus housing expenses depend on the lifestyle preference of the students because many factors affect the cost of living, like eating out or cooking at home, location, entertainment, and other expenses. Many times, students don’t get the college on-campus accommodation, or they don’t want to live in on–campus housing, so they choose to live in a private or shared apartment, which rents around €850 – €1,200/month.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className="md:text-sm text-xs font-semibold py-3">Tip: Booking accommodation early can help reduce expenses. </p>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Food Cost</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs font-light py-3">Moving to Ireland as a student, food was one of those things, It adds up quickly if you’re not careful. Whether you're living on campus or renting a flat. Students have many options, but choosing the right option that easily aligns with their cost-of-living spending is important. </p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong> Meal Plans (On-Campus):</strong> On-campus accommodation, there’s usually a student canteen or mess where food is super affordable. The average cost of the meal is €3 to €6 per meal, and monthly, that came out to around €100 to €150, and it saved you money from worrying about groceries or cooking when classes got hectic. Not gourmet food, but enough to keep going.
                        </p>,
                        <p>
                            <strong>Cooking at Home:</strong> Choosing off-campus accommodation and cooking at home. It’s way cheaper and lets you eat the way you want. The average spending on cooking at home is about €150 to €200 monthly on groceries.
                        </p>,
                        <p>
                            <strong>Eating Out:</strong> Eating out in Ireland isn’t exactly cheap. A regular meal at a decent cafe easily costs €12 to €20. So, if you eat out just 3–4 times a month, you’re already spending €50 to €100. Eating out too often will drain your budget faster than you expect.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className="md:text-sm text-xs font-semibold py-3">How Much You Might Spend Monthly </p>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                    <TableContainer component={Paper} className='!rounded-none'>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Type of Food Choice ', 'Avg.. Monthly Spend (€) ', 'In INR (₹) '].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tableData.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.costType}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountEUR}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountINR}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Transportation</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs py-3'>For travelling in Ireland is relatively easy for the students because of the good connectivity of infrastructure and cheap public transportation as compared to other countries. In Ireland, students have many options for transportation, including public transport and, own vehicles. Let's understand each mode of transportation with its pros and cons: </p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Public transport pass:</strong> The good public transportation is developed in Ireland, for Students, monthly passes for buses are available to travel within the cities, and the cost of a monthly pass costs around €160 per month with unlimited travel.
                        </p>,
                        <p>
                            <strong>Own Vehicle:</strong>  Some students prefer a second-hand bike; it's a one-time expense, but quite expensive. In Ireland craze of eco-friendly biking is most popular, and people use the bikes for exercise to stay fit.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className='md:text-sm text-xs py-3'>Here is the mode of transportation option for students: buses, bikes, and the average cost is in the table :</p>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                    <TableContainer component={Paper} className='!rounded-none'>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Mode of Transport ', 'Monthly Cost (EUR) ', 'INR Equivalent '].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tableDatas.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.costType}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountEUR}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountINR}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
                <p className='md:text-sm text-xs py-3 font-semibold'>TIP: Dublin’s “Leap Card” offers great savings for students. </p>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Healthcare & Insurance</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs '>Health insurance is mandatory for international students. Before applying for the visa, students need to apply for the private medical insurance valid till the date they land in Ireland. The cost of health insurance is between €150 – €300 per month (INR 13,275 - INR 26,550). Some universities include health insurance fees in their tuition fees. </p>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Utilities (Electricity, Internet, Mobile, etc.) </h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs py-3'>Utilities include electricity, heating, waste collection, internet, and your mobile phone plan. Living in a shared apartment or off-campus accommodation, you’ll also need to plan a budget for utilities.  </p>
                <p className='md:text-sm text-xs' >Here the utilities like electricity, internet and mobile plan etc. monthly cost in Ireland :</p>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto my-6">
                    <TableContainer component={Paper} className='!rounded-none'>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Utility Type ', 'Estimated Monthly Cost (EUR) ', 'INR Equivalent (₹) '].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tableDatass.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.costType}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountEUR}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountINR}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
                <CTAButton description='Know the real cost of living in Ireland! Use the EpiCred Cost of Living Tool to plan smart.' buttonText='Talk To Our Expert' onClick={() => window.location.href = "#form"} />
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'> Lifestyle & Miscellaneous </h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <ul className="list-disc pl-6 text-justify md:text-sm text-xs space-y-1">
                    <li>Gym membership: €30 – €50/month</li>
                    <li>Entertainment & subscriptions: €20 – €40/month</li>
                    <li>Occasional shopping or travel: €50 – €100/month</li>
                </ul>
            </div>
        </div>
    )
}

export default BreakDown
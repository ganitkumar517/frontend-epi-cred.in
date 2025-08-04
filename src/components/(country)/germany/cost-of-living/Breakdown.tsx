import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const BreakDown = () => {

    const tableData = [
        { costType: 'Student Meal Plan (Mensa)', amountEUR: '€100 – €150', amountINR: '₹8,850 – ₹13,275' },
        { costType: 'Groceries (Home Cooking)', amountEUR: '€150 – €250', amountINR: '₹13,275 – ₹22,125' },
        { costType: 'Eating Out Occasionally', amountEUR: '€50 – €100', amountINR: '₹4,425 – ₹8,850' },
    ]

    const tableDatas = [
        { costType: 'With a Semester Ticket', amountEUR: 'Covered in tuition', amountINR: '-' },
        { costType: 'Public Transport (No Ticket)', amountEUR: '€30 – €90', amountINR: '₹2,655 – ₹7,965' },
        { costType: 'Biking (Initial Cost)', amountEUR: '€50 – €150 (one-time)', amountINR: '₹4,425 – ₹13,275' },
    ]



    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Breakdown of Key
                <span className='text-gradient'> Living Costs in Germany</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Accommodation</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>On-campus:</strong> Hostels or dorms are generally available at the universities in Germany. On-campus housing is an affordable accommodation for students because universities provide all the facilities, including the hostel-like food, internet, water, electricity, etc, so the total cost is comparable cheaper and no stress to think about these perspectives.
                        </p>,
                        <p>
                            <strong>Off-campus:</strong> Hostel and dorms are limited in universities, so students live in shared apartments, rental apartments according to their preference. The off-campus accommodation costs around €350 – €650/month.
                        </p>,
                        <p>
                            <strong>Average rent costs in major cities:</strong>  The cost of rent in major cities is comparable to on-campus and off-campus housing. The big cities like Munich and Frankfurt are expensive in Germany.
                        </p>,
                        <p>
                            <strong>Pro tip:</strong>  The southern part of Germany is the most expensive compared to other parts of Germany.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Food Cost</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Meal Plans:</strong> The on campus offers subsidized Mensa (Student Canteens) that is available for students to have full meals at an affordable price. The cost per meal in Mensa is around €2.50 – €4.50 (INR 220 to INR 400).
                        </p>,
                        <p>
                            <strong>Cooking at Home:</strong>  The most economical choice for students to minimize the expense and also Cooking at home is a healthier and more cost-effective option than dining at Mensa. or eating out. The monthly groceries cost €150 – €250 (INR 13,275 – INR 22,125).
                        </p>,
                        <p>
                            <strong>Eating Out:</strong> Eating out in Germany is more expensive because the higher food prices in restaurants start at €12 – €20 (INR 1,062 – INR 1,775) per meal. Regularly eating out also has a bad impact on your health.
                        </p>,
                        <p>
                            <strong>Here is the list of categories including the student meal, groceries, eating out cost in euro and Indian rupees.</strong>
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                    <TableContainer component={Paper} className='!rounded-none'>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Category', 'Estimated Cost (EUR)', 'Cost in INR'].map(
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
                <p className='md:text-sm text-xs py-3'>In Germany, many options are available for students; generally, students prefer public transportation because it is cheaper and well-connected.</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Public Transport:</strong>  In Germany, many universities provide the semester ticket for students to travel on buses unlimited within the city or the region. The cost of a semester ticket is included in the college fees. Other than this monthly local transport pass costs €30 – €90 (INR 2,655 to INR 5,000).
                        </p>,
                        <p>
                            <strong>  Own Vehicle:</strong> The students in Germany have a craze for cycling, which is the most affordable, flexible way to commute, and eco-friendly, to promote sustainability. The cost of the second-hand cycle is €50 – €150 (INR 4,000 to INR 13,000).
                        </p>,
                        <p>
                            <strong>Tip:</strong>  In Germany, use Deutsche Bahn (DB), FixiBus, and Blablacar to explore Europe.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                    <TableContainer component={Paper} className='!rounded-none'>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Category', 'Estimated Cost (EUR)', 'Cost in INR'].map(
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
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Utilities and Internet</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs pb-6'>In Germany, many options are available for students; generally, students prefer public transportation because it is cheaper and well-connected.</p>
                <CTAButton description='Know the real cost of living in Germany! Use the EpiCred Cost of Living Tool to plan smart.' buttonText='Talk To Our Expert' onClick={() => window.location.href = "#form"} />
            </div>
        </div>
    )
}

export default BreakDown
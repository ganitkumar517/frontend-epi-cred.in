import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const BreakDown = () => {

    const tableData = [
        {
            category: 'On-Campus Stay',
            rows: [
                { city: 'Public Colleges', eur: 'USD 1,100 per year', inr: '94,000 INR' },
                { city: 'Private College', eur: 'USD 9,800 per year', inr: '8,37,784 INR' },
            ],
        },
        {
            category: 'Off-Campus Stay',
            rows: [
                { city: 'Shared Apartment', eur: 'USD 450 per month', inr: '38,000 INR' },
                { city: '1 BHK in Rural Areas', eur: 'USD 500 per month', inr: '42,000 INR' },
                { city: '1 BHK in Urban Areas', eur: 'USD 3,500 per month', inr: '2,99,208 INR' },
            ],
        },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Breakdown of Key
                <span className='text-gradient'> Living Costs in USA</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Accommodation</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>On-campus vs. off-campus housing:</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>On-campus accommodation</strong>  is where the college offers a hostel or dormitory to students.  Sometimes the campus is near the college, or sometimes it's far away from the college.
                        </p>,
                        <p>
                            <strong> Off-Campus Accommodation</strong> is generally a PG, home, or apartment depending on the student's preference. In the USA, apartments and other home stays leased are generally leased for 12 months plus security, so it's quite an expensive investment compared to on-campus.
                        </p>,
                        <p>
                            <strong>Average rent costs in major cities:</strong>   One of the major factors of the cost of living depends on the area or locality in which you are living. Big cities like Boston and New York have a high rent compared to suburban cities.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className='md:text-sm text-xs py-3 font-semibold'>Types of accommodation:</p>
                <p className='md:text-sm text-xs py-3 '>For international students studying in the USA, the accommodation cost depends on the choice; if you are living in on-campus accommodation, it will be cheaper as compared to off-campus.
                    Here are some factors that depend on the type of accommodation:   </p>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                    <TableContainer className='!rounded-none' component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                            <TableHead className='!border-b-[#640075]'>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Accommodation Type</TableCell>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Average Cost</TableCell>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>In Rupees</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tableData.map((section) => (
                                    <React.Fragment key={section.category}>
                                        <TableRow>
                                            <TableCell colSpan={3} sx={{ backgroundColor: '#640075', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid black' }} className='md:text-sm text-xs'>
                                                {section.category}
                                            </TableCell>
                                        </TableRow>
                                        {section.rows.map((row, index) => (
                                            <TableRow
                                                key={row.city}
                                                sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                            >
                                                <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>{row.city}</TableCell>
                                                <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>{row.eur}</TableCell>
                                                <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>{row.inr}</TableCell>
                                            </TableRow>
                                        ))}
                                    </React.Fragment>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Food Cost</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Meal Plans:</strong> Meal plans: Food is an essential thing for survival. Meal plans depend on eating habits.
                            <br />On campus Meal: 250 dollars per month
                            <br /> Off-Campus Meal: 600 per month.
                        </p>,
                        <p>
                            <strong>Eating out vs. cooking at home:</strong> Eating out can be regularly expensive, and cooking at home may save $200-$300 per month, so it's up to the students what they prefer. Many Students prefer to cook at home because of the taste, convenience, food saving, and avoiding unhealthy food products.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Transportation</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs py-3'>Transportation costs depend on the distance from the college and the mode of transportation. The cost of personal transportation may increase because of insurance, maintenance, and parking fees.</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Public Transport:</strong>  Most cities have buses, subways, or trams. Monthly passes typically cost between $50 and $120.
                        </p>,
                        <p>
                            <strong>Owning personal transport (car/ bike):</strong>  This adds expenses like insurance, gas, maintenance, and parking fees, which can be costly.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Utilities and Internet</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs pb-6'>In Germany, many options are available for students; generally, students prefer public transportation because it is cheaper and well-connected.</p>
                <div className="grid grid-cols-1  gap-4 pb-6">
                    {[
                        <p>
                            <strong>Electricity, water, heating:</strong> Usually between $100 and $200 per month, depending on the season and usage.
                        </p>,
                        <p>
                            <strong>Internet and phone:</strong> Internet service costs about $40–$70 per month. Mobile phone plans vary but average around $40–$60 monthly.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <CTAButton description='Know the real cost of living in USA! Use the EpiCred Cost of Living Tool to plan smart.' buttonText='Talk To Our Expert' onClick={() => window.location.href = "#form"} />
            </div>
        </div>
    )
}

export default BreakDown
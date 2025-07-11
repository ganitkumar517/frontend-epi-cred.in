import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const OneTimeCost = () => {

    const tableData = [
        { costType: 'Visa Application Fee', amountGBP: '£490/year', amountINR: '51,450/year' },
        { costType: 'NHS Surcharge (per year)', amountGBP: '£470/year', amountINR: '49,350/year' },
        { costType: 'Flight Tickets (India–UK)', amountGBP: '£400 – £800/year', amountINR: '42,000 – 84,000/year' },
        { costType: 'Winter Clothing', amountGBP: '£100 – £300/year', amountINR: '42,000 – 84,000/year' },
        { costType: 'Books & Stationery', amountGBP: '£300 – £500/year', amountINR: '31,500 – 52,500/year' },
    ]


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Optional and One-time
                <span className='text-gradient'> Expense in UK</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Health Insurance  </h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            Health insurance is mandatory for international students; Immigration Health Surcharge (IHS) is required when applying for a student visa.  The students must pay the IHS fee of £776 per year (around INR 85,000). This IHS gives you access to the UK national health service.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Private Insurance (optional)</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            Some students prefer extra coverage.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Visa Application</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            For international students, the visa fee application is £490 (approx. INR 54,000). This is a one-time expense for international students.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Flight Tickets</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            This flight expense depends on how frequently you move and travel. The direct flight to the UK from major cities such as Delhi, Mumbai, Hyderabad, etc, costs around INR 20,000 to over INR 100,000. Here are the pro tips for students: Travelling in November is generally the most affordable, with an average cost of around INR 30,000.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Books and stationery</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            The cost of books and other stationery items depends on the course you enroll in. To minimize the expense, you should purchase reused books, digital books, and library-issued books.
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
                                    {['Category', 'Approx. Cost per Year (GBP)', 'Approx. Cost per Year (INR)'].map(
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
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountGBP}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountINR}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
        </div>
    )
}

export default OneTimeCost
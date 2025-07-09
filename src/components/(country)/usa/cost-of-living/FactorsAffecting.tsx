import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'


export default function FactorsAffecting() {
    // US Cities cost of living data
    const usCitiesData = [
        {
            category: 'BIG CITIES',
            rows: [
                { city: 'New York', usd: 'USD 3,300', inr: '2,82,039 INR' },
                { city: 'California', usd: 'USD 4,000', inr: '3,41,952 INR' },
                { city: 'Boston', usd: 'USD 3,316', inr: '2,83,478 INR' },
                { city: 'San Francisco', usd: 'USD 4,000', inr: '3,41,952 INR' },
            ],
        },
        {
            category: 'TOWNS AND RURAL / SUBURBAN CITIES',
            rows: [
                { city: 'Atlanta', usd: 'USD 2,200', inr: '1,88,074 INR' },
                { city: 'New Orleans', usd: 'USD 2,000', inr: '1,70,976 INR' },
                { city: 'Texas', usd: 'USD 2,000', inr: '1,70,976 INR' },
                { city: 'Seattle', usd: 'USD 2,500', inr: '1,70,976 INR' },
            ],
        },
    ];

    // Lifestyle & Choices data
    const lifestyleData = [
        { costType: 'Books and Miscellaneous', amountUSD: 'USD 900 - 2000 per year', amountINR: '76,000 to 170,000 INR' },
        { costType: 'Travel Expenses', amountUSD: 'USD 300 to USD 700 per year', amountINR: '25,000 to 60,000 INR' },
        { costType: 'Food', amountUSD: 'USD 200 to 600 per month', amountINR: '17,000 to 51,000 INR' },
        { costType: 'Phone Subscription', amountUSD: 'USD 50 per month', amountINR: '4000 INR' },
        { costType: 'Clothes', amountUSD: 'USD 500 per year', amountINR: '42,744 INR' },
        { costType: 'Water, Trash, and Sewer', amountUSD: 'USD 50-75 per month', amountINR: '4000 to 6411 INR' },
        { costType: 'Home Internet', amountUSD: 'USD 45 to 50 per month', amountINR: '4000 INR' },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Factors Affecting the
                <span className='text-gradient'> Cost of Living in USA</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Location:</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Location is one of the biggest factors in the cost of living. Big cities like New York, San Francisco are quite expensive cities as compared to smaller towns and rural areas.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Here is the comparison list of the cost-of-living in different cities of USA, including the New York, California, Boston, Texas, and Atlanta etc.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                        <TableHead className='!border-b-[#640075]'>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>City</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Average Monthly Cost of Living (USD)</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>In Rupees</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {usCitiesData.map((section) => (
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
                                            <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>{row.usd}</TableCell>
                                            <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>{row.inr}</TableCell>
                                        </TableRow>
                                    ))}
                                </React.Fragment>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Lifestyle & Choices</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                A student's monthly expenses also depend on their lifestyle preferences and spending habits. The cost of living can increase significantly if students frequently spend time dining out, shopping, entertainment, and other personal indulgences.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Lifestyle Expenses', 'Average Yearly/Monthly Expenses (USD)', 'In Rupees'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {lifestyleData.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.costType}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountUSD}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountINR}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}

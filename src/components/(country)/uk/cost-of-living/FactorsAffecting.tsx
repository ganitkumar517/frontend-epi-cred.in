import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

export default function FactorsAffecting() {
    // Location table data from the image
    const locationData = [
        { city: 'London', rentGBP: '£800 – £1,200', rentINR: '84,000 – 1,26,000' },
        { city: 'Manchester', rentGBP: '£500 – £800', rentINR: '52,500 – 84,000' },
        { city: 'Birmingham', rentGBP: '£500 – £750', rentINR: '52,500 – 78,750' },
        { city: 'Leeds', rentGBP: '£450 – £700', rentINR: '47,250 – 73,500' },
        { city: 'Glasgow', rentGBP: '£400 – £650', rentINR: '42,000 – 68,250' },
    ];

    // Lifestyle table data from the image
    const lifestyleData = [
        { expense: 'Rent (Outside London)', monthlyGBP: '£500 – £800', monthlyINR: '52,500 – 84,000' },
        { expense: 'Rent (In London)', monthlyGBP: '£800 – £1,200', monthlyINR: '84,000 – 1,26,000' },
        { expense: 'Food and Groceries', monthlyGBP: '£150 – £300', monthlyINR: '15,750 – 31,500' },
        { expense: 'Public Transport', monthlyGBP: '£40 – £100', monthlyINR: '4,200 – 10,500' },
        { expense: 'Mobile and Internet', monthlyGBP: '£30 – £50', monthlyINR: '3,150 – 5,250' },
        { expense: 'Entertainment', monthlyGBP: '£40 – £100', monthlyINR: '4,200 – 10,500' },
        { expense: 'Personal/Miscellaneous', monthlyGBP: '£50 – £100', monthlyINR: '5,250 – 10,500' },
        { expense: 'Total (approx.)', monthlyGBP: '£900 – £1,300', monthlyINR: '94,500 – 1,36,500' },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Factors Affecting <span className='text-gradient'>Cost of living in the UK</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Location</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Location is one of the biggest factors in the cost of living. In urban cities like London, the cost of living is quite high compared to suburban cities.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Check the cost of living of London, Manchester, Leeds etc. in the UK
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                        <TableHead className='!border-b-[#640075]'>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>City</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Rent per Month (GBP)</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Cost in INR (Approx.)</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {locationData.map((row, index) => (
                                <TableRow key={row.city} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.city}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.rentGBP}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.rentINR}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Lifestyle</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Dining out, shopping habits, and travel increase costs. Check the monthly expense like rent, food, transport and monthly cost in UK
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="lifestyle table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>Expense Category</TableCell>
                                <TableCell sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>Avg. Monthly Cost (GBP)</TableCell>
                                <TableCell sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>Avg. Monthly Cost (INR)</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {lifestyleData.map((row, index) => (
                                <TableRow key={index} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                    <TableCell sx={{ fontWeight: row.expense === 'Total (approx.)' ? 'bold' : 'normal', border: '1px solid black' }} className='md:text-sm text-xs'>{row.expense}</TableCell>
                                    <TableCell sx={{ fontWeight: row.expense === 'Total (approx.)' ? 'bold' : 'normal', border: '1px solid black' }} className='md:text-sm text-xs'>{row.monthlyGBP}</TableCell>
                                    <TableCell sx={{ fontWeight: row.expense === 'Total (approx.)' ? 'bold' : 'normal', border: '1px solid black' }} className='md:text-sm text-xs'>{row.monthlyINR}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

export default function FactorsAffecting() {
    // Location table data from the image
    const locationData = [
        { city: 'Toronto', rent: '800–2500 (₹49,000—₹1,50,000)' },
        { city: 'Vancouver', rent: '900–1,400 (₹55,000—₹86,000)' },
        { city: 'Montreal', rent: '500–900 (₹31,000—₹55,000)' },
        { city: 'Ottawa', rent: '600–1,000 (₹37,000—₹61,000)' },
        { city: 'Quebec City', rent: '500–1200 (₹31,000—₹76,000)' },
    ];

    // Lifestyle table data from the image
    const lifestyleData = [
        { expense: 'Textbooks', monthly: '—', annual: '$600' },
        { expense: 'On-campus Rent', monthly: '$600', annual: '$7,200' },
        { expense: 'Mobile Phone (Basic Package)', monthly: '$30', annual: '$360' },
        { expense: 'Public Transit Pass', monthly: '$40', annual: '$480' },
        { expense: 'Groceries / Food', monthly: '$300', annual: '$3,600' },
        { expense: 'Entertainment / Clothes / Gift', monthly: '$80', annual: '$960' },
        { expense: 'Car: Insurance', monthly: '—', annual: '$1,500' },
        { expense: 'Car: Fuel', monthly: '$200', annual: '$2,400' },
        { expense: 'Total Monthly Expenses', monthly: '$1,320', annual: '—' },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Factors Affecting the
                <span className='text-gradient'> Cost of Living in Canada</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Location</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Location is one of the major factors of cost of living, not only in Canada but everywhere in the world. The living costs of urban and big cities are more than those of suburban and rural cities.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                        <TableHead className='!border-b-[#640075]'>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>City</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Average Student Rent (Monthly)(CAD)</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {locationData.map((row, index) => (
                                <TableRow key={row.city} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 md:text-sm text-xs'>{row.city}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>{row.rent}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Lifestyle</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Lifestyle depends on person to person and their habit of spending. E.g., eating out frequently, entertainment spending, and shopping habits all influence the monthly budget.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="lifestyle table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Expense</TableCell>
                                <TableCell sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Monthly Cost (CAD)</TableCell>
                                <TableCell sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Annual Cost (CAD)</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {lifestyleData.map((row, index) => (
                                <TableRow key={index} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.expense}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.monthly}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.annual}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}

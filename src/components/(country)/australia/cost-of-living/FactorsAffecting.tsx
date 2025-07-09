import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

export default function FactorsAffecting() {

    const cityCostData = [
        { city: 'Canberra', aud: 'AUD 4,310', inr: '₹2,44,593' },
        { city: 'Sydney', aud: 'AUD 3,982', inr: '₹2,25,979' },
        { city: 'Melbourne', aud: 'AUD 3,778', inr: '₹2,14,402' },
        { city: 'Perth', aud: 'AUD 3,774', inr: '₹2,14,175' },
        { city: 'Brisbane', aud: 'AUD 3,726', inr: '₹2,11,451' },
        { city: 'Hobart', aud: 'AUD 3,614', inr: '₹2,05,095' },
        { city: 'Adelaide', aud: 'AUD 3,502', inr: '₹1,98,739' },
        { city: 'Darwin', aud: 'AUD 3,486', inr: '₹1,97,831' },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                What factors affect the
                <span className='text-gradient'> Cost of living in Australia?</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Location</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The Cost of living in Australia varies from one location from big cities to small suburban cities. Here is the list to check the cost of living from place to place.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                        <TableHead className='!border-b-[#640075]'>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Australian City</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Cost of Living/Month (AUD)</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Cost of Living/Month (INR)</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {cityCostData.map((row, index) => (
                                <TableRow key={row.city} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.city}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.aud}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.inr}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Lifestyle</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The Cost of living generally depends on the students' spending and saving behaviour. It depends on personal choices and preferences. E.g.. Eating out vs cooking at home or savings vs spending.
            </p>
        </div>
    )
}

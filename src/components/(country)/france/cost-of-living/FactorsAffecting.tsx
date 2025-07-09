import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

export default function FactorsAffecting() {
    // Location table data from the image
    const locationData = [
        { city: 'Paris', rentEUR: '€988.00', rentINR: '₹67,579.20' },
        { city: 'Montpellier', rentEUR: '€633.00', rentINR: '₹43,297.20' },
        { city: 'Lyon', rentEUR: '€520.00', rentINR: '₹35,568.00' },
        { city: 'Lille', rentEUR: '€533.00', rentINR: '₹36,481.20' },
        { city: 'Toulouse', rentEUR: '€528.00', rentINR: '₹36,136.80' },
    ];


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Factors Affecting the
                <span className='text-gradient'> Cost of Living in France</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Location</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Location is one of the most important factors to differentiate the budget, if you are staying in Paris, which costs you double as compared to Toulouse, Little, and Lyon. Here is the table to find out the difference.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                        <TableHead className='!border-b-[#640075]'>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>City</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Rent (EUR)</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Rent (INR)</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {locationData.map((row, index) => (
                                <TableRow key={row.city} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>{row.city}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>{row.rentEUR}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>{row.rentINR}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Lifestyle</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Students' preferences and daily habits of spending play an important role in the cost of living. How much you spend shopping, transport, and eating out are some factors based on your lifestyle and choices.
            </p>
        </div>
    )
}

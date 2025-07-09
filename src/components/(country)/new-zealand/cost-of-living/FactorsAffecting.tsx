import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

export default function FactorsAffecting() {
    // Location table data from the image
    const locationData = [
        { city: 'Auckland', category: 'Large City', yearlyNZD: 'NZD 18,000 – 24,000', yearlyINR: '₹9,27,000 – ₹12,36,000' },
        { city: 'Wellington', category: 'Large City', yearlyNZD: 'NZD 16,800 – 24,000', yearlyINR: '₹8,65,200 – ₹12,36,000' },
        { city: 'Christchurch', category: 'Large City', yearlyNZD: 'NZD 12,000 – 16,800', yearlyINR: '₹6,18,000 – ₹8,65,200' },
        { city: 'Hamilton', category: 'Suburban City', yearlyNZD: 'NZD 8,400 – 10,800', yearlyINR: '₹4,32,600 – ₹5,56,200' },
        { city: 'Toulouse', category: 'Suburban City', yearlyNZD: 'NZD 9,600 – 15,600', yearlyINR: '₹4,94,400 – ₹8,03,400' },
        { city: 'Napier', category: 'Suburban City', yearlyNZD: 'NZD 10,800 – 13,200', yearlyINR: '₹5,56,200 – ₹6,79,800' },
        { city: 'Hastings', category: 'Suburban City', yearlyNZD: 'NZD 8,400 – 10,800', yearlyINR: '₹4,32,600 – ₹5,56,200' },
    ];


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Factors Affecting the
                <span className='text-gradient'> Cost of Living in New Zealand</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Location</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The cost of living in New Zealand also varies from big cities to small cities; the big cities like Auckland and Wellington are expensive due to higher rent and living standards.
                Other than big cities, small urban or suburban placesbudget-friendly, and well well-developed infrastructure and a good quality of living.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>Check the yearly rental comparison in big cities like Auckland & small cities like Hamilton in this table:</p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                        <TableHead className='!border-b-[#640075]'>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>City Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Category</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Average Yearly Cost (NZD)</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='md:text-sm text-xs'>Average Yearly Cost (INR)</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {locationData.map((row, index) => (
                                <TableRow key={row.city} sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}>
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.city}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.category}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.yearlyNZD}</TableCell>
                                    <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>{row.yearlyINR}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Lifestyle</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The student's lifestyle is also one of the biggest factors in deciding the cost of living. The lifestyle is based on the habit of spending time like some students prefer cooking at home, walking to class, sticking to a simple routine, etc.
            </p>
        </div>
    )
}

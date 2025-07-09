import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'


export default function FactorsAffecting() {
    const tableData = [
        {
            category: 'BIG CITIES',
            rows: [
                { city: 'Munich', eur: '€1,910', inr: '₹1,69,280' },
                { city: 'Frankfurt', eur: '€1,692', inr: '₹1,50,158' },
                { city: 'Berlin', eur: '€1,549', inr: '₹1,37,280' },
                { city: 'Hamburg', eur: '€1,625', inr: '₹1,44,318' },
                { city: 'Stuttgart', eur: '€1,420', inr: '₹1,26,096' },
            ],
        },
        {
            category: 'TOWNS & STUDENT CITIES',
            rows: [
                { city: 'Aachen', eur: '€1,227', inr: '₹1,08,954' },
                { city: 'Leipzig', eur: '€1,145', inr: '₹1,01,644' },
                { city: 'Dresden', eur: '€1,072', inr: '₹95,105' },
                { city: 'Chemnitz', eur: '€1,000', inr: '₹88,800' },
                { city: 'Magdeburg', eur: '€970', inr: '₹86,136' },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Factors Affecting the
                <span className='text-gradient'> Cost of Living in Germany</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Location:</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                In Germany, the southern part is quite expensive, cities like Munich and some cities like Dresden are more affordable options for students.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                City-wise cost of living in Germany for international students, in this table, the cities like Munich, Frankfurt, Berlin cost is comparable high as compared to Aachen, Leipzig, Magdeburg, etc.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto mt-6">
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                        <TableHead className='!border-b-[#640075]'>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>City</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Average Monthly Cost of Living (EUR)</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>In INR</TableCell>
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
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Lifestyle & Choices</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                A student’s monthly expenses also depend on their lifestyle preferences and spending habits. The cost of living can increase significantly if students frequently spend time dining out, shopping, entertainment, and other personal indulgences.
            </p>
        </div>
    )
}

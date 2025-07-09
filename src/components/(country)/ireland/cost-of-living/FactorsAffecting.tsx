import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'


export default function FactorsAffecting() {
    const tableData = [
        {
            category: 'Big and Metro Cities',
            rows: [
                { city: 'Dublin', eur: '€1,800 – €2,200', inr: '₹1,59,840 – ₹1,95,360' },
                { city: 'Cork', eur: '€1,400 – €1,700', inr: '₹1,24,320 – ₹1,50,240' },
                { city: 'Galway', eur: '€1,300 – €1,600', inr: '₹1,15,440 – ₹1,42,080' },
                { city: 'Limerick', eur: '€1,200 – €1,500', inr: '₹1,06,560 – ₹1,33,200' },
            ],
        },
        {
            category: 'Small and Suburban Towns',
            rows: [
                { city: 'Maynooth', eur: '€1,100 – €1,400', inr: '₹97,680 – ₹1,24,320' },
                { city: 'Waterford', eur: '€1,000 – €1,300', inr: '₹88,800 – ₹1,15,440' },
                { city: 'Sligo', eur: '€950 – €1,200', inr: '₹84,360 – ₹1,06,560' },
                { city: 'Athlone', eur: '€900 – €1,100', inr: '₹79,920 – ₹97,680' },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Factors Affecting the
                <span className='text-gradient'> Cost of Living in Ireland</span>
            </h2>
            <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Location:</h3>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Dublin is more expensive than Galway, Limerick, or Cork.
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
            <p className=' text-justify  md:text-sm text-xs  font-light'>The student's lifestyle is also one of the biggest factors in deciding the cost of living. The lifestyle based on the habit of spending like some students prefer cooking at home, walking to the class, sticking to simple routine, and others might travel frequently, eating out regularly spend more on personal items like clothing, gadgets etc.  student's monthly expenses also depend on their lifestyle preferences and spending habits. The cost of living can increase significantly if students frequently spend time dining out, shopping, entertainment, and other personal indulgences.
            </p>
        </div>
    )
}

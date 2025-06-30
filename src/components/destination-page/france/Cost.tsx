import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Cost = () => {
    const tableData = [
        { costType: "Bachelor's Degree (Licence)", amountEUR: '€175/year', amountINR: '₹15,645' },
        { costType: "Master's Degree", amountEUR: '€250/year', amountINR: '₹22,350' },
        { costType: 'Engineering School', amountEUR: '€618/year', amountINR: '₹55,249' },
        { costType: 'Doctoral Degree', amountEUR: '€391/year', amountINR: '₹34,955' },
        { costType: 'Living Cost – Paris', amountEUR: '€1,200–1,800/month', amountINR: '₹1,07,280–1,60,920' },
        { costType: 'Living Cost – Nice', amountEUR: '€900–1,400/month', amountINR: '₹80,460–1,25,160' },
        { costType: 'Living Cost – Lyon, Bordeaux, etc.', amountEUR: '€800–1,000/month', amountINR: '₹71,520–89,400' },
        { costType: 'Living Cost – Other Cities', amountEUR: 'At least €650/month', amountINR: '₹58,110' },
        { costType: 'Student Residence (Outside Paris)', amountEUR: '€200/month', amountINR: '₹17,880' },
        { costType: 'Student Residence (Paris)', amountEUR: '€400/month', amountINR: '₹35,760' },
        { costType: 'Shared Apartment', amountEUR: '€400–700/month', amountINR: '₹35,760–62,580' },
        { costType: 'Shared Apartment (Paris)', amountEUR: '€800/month', amountINR: '₹71,520' },
        { costType: 'Small Apartment (Smaller Cities)', amountEUR: '€300/month', amountINR: '₹26,820' },
        { costType: 'Family Apartment (Rent Range)', amountEUR: '€700–1,000/month', amountINR: '₹62,580–89,400' },
        { costType: 'Utility Bills', amountEUR: '€200/month', amountINR: '₹17,880' },
        { costType: 'Public Transport Pass (Monthly)', amountEUR: '€30–75', amountINR: '₹2,682–6,705' },
    ]


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Cost of   <span className='text-gradient'> Education in the Australia</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Taking out a study loan is a big deal! Without proper knowledge of future expenses, the cost of education in France might be high. The cost of education in France is dependent on a lot of external factors like your accommodation, utilities, and travel other than the common ones like tuition fees.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Cost Type', 'Amount (€)', 'Amount (INR)'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountEUR}</TableCell>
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

export default Cost


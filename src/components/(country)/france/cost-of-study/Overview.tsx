import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Overview() {
    const tableData = [
        {
            level: "Bachelor’s Degree (Licence)",
            costEUR: "€175/year",
            costINR: "₹15,645"
        },
        {
            level: "Master’s Degree",
            costEUR: "€250/year",
            costINR: "₹22,350"
        },
        {
            level: "Engineering School",
            costEUR: "€250/year",
            costINR: "₹55,249"
        },
        {
            level: "Doctoral Degree",
            costEUR: "€391/year",
            costINR: "₹34,955"
        }
    ];

    const tableData2 = [
        {
            particulars: 'Living Cost – Paris',
            amountEUR: '€1,200–1,800/month',
            amountINR: '₹1,07,280–1,60,920'
        },
        {
            particulars: 'Living Cost – Nice',
            amountEUR: '€900–1,400/month',
            amountINR: '₹80,460–1,25,160'
        },
        {
            particulars: 'Living Cost – Lyon, Bordeaux, etc.',
            amountEUR: '€800–1,000/month',
            amountINR: '₹71,520–89,400'
        },
        {
            particulars: 'Living Cost – Other Cities',
            amountEUR: 'At least €650/month',
            amountINR: '₹58,110'
        },
        {
            particulars: 'Student Residence (Outside Paris)',
            amountEUR: '€200/month',
            amountINR: '₹17,880'
        },
        {
            particulars: 'Student Residence (Paris)',
            amountEUR: '€400/month',
            amountINR: '₹35,760'
        },
        {
            particulars: 'Shared Apartment',
            amountEUR: '€400–700/month',
            amountINR: '₹35,760–62,580'
        },
        {
            particulars: 'Shared Apartment (Paris)',
            amountEUR: '€800/month',
            amountINR: '₹71,520'
        },
        {
            particulars: 'Small Apartment (Smaller Cities)',
            amountEUR: '€300/month',
            amountINR: '₹26,820'
        },
        {
            particulars: 'Family Apartment (Rent Range)',
            amountEUR: '€700–1,000/month',
            amountINR: '₹62,580–89,400'
        },
        {
            particulars: 'Utility Bills',
            amountEUR: '€200/month',
            amountINR: '₹17,880'
        },
        {
            particulars: 'Public Transport Pass (Monthly)',
            amountEUR: '€30–75',
            amountINR: '₹2,682–6,705'
        }
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle title='Costs in France' description='Overview of Study ' />
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Tuition Fees</p>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <Description description='Tuition fees in France are very affordable, with Bachelor’s degrees starting at just €175/year and Master’s programs around €250/year. Here is a table: ' />
                    <TableContainer className='!rounded-none' component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Cost Type', 'Amount (EUR)', 'Amount (INR)'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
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
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.level}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.costEUR}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.costINR}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Living Expenses</p>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <Description description='Living costs vary by city, with monthly expenses ranging from about €650 in smaller cities to €1,800 in Paris, including rent, food, and transport. This table can help you:' />
                    <TableContainer className='!rounded-none' component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Particulars', 'Amount (EUR)', 'Amount (INR)'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tableData2.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.particulars}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.amountEUR}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.amountINR}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <Description description='These expenses may vary depending on the university and the city you live in.' />
                    <CTAButton buttonText='Use the Tool!' onClick={() => window.location.href = '/cost-of-studying-abroad'} description='Use Our Cost of Studying Abroad Tool to Find Out How Much Funds You Need' />
                </div>
            </div>
        </div>
    )
}

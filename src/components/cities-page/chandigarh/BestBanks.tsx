import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const BestBanks = () => {

    const tableData = [
        { costType: 'Avanse Financial Services', amountEUR: 'Not Specified (Varies by profile) ' },
        { costType: 'ICICI Bank', amountEUR: 'Not Specified (Varies by profile) ' },
        { costType: 'IDFC First Bank', amountEUR: 'Starting from 9.5% ' },
        { costType: 'Bank of Baroda', amountEUR: 'Starting from 7.90% (for select institutions) ' },
        { costType: 'State Bank of India', amountEUR: 'Starting from 7.90% (for select institutions) ' },
        { costType: 'Credila', amountEUR: 'Starting from 10.25% ' },
        { costType: 'InCred Finance', amountEUR: 'Not Specified (Varies by profile) ' },
    ]



    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Top Banks and NBFCs in Chandigarh for
                <span className='text-gradient'> Education Loans (For Studying in India)</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs py-3'>Are you planning to stay in India for your studies? Colleges like Panjab University, Chitkara University, UIET, or Chandigarh University attract thousands of students every year, and most of them need financial support. Luckily, Chandigarh has several banks and NBFCs that offer education loans for local courses. Your loan terms will usually depend on your college, academic history, and your co-applicant’s income. These are some banks and NBFCs to consider: </p>
                <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto my-6">
                    <TableContainer component={Paper} className='!rounded-none'>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Bank/NBFC Name ', 'Interest Rate '].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>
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
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
                <p className='md:text-sm text-xs font-light'>These lenders usually have branches across sectors like 17, 22, and near student hubs. But instead of hopping from one bank to another, you can use EpiCred to compare all your options in one go and apply from home.</p>
                <CTAButton description='Struggling to find the right loan? Let EpiCred do the hard work for you ' buttonText='Talk To Our Loan Advisor' onClick={() => window.location.href = "#form"} />
            </div>
        </div>
    )
}

export default BestBanks